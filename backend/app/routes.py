from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from .models import db, User, Transaction, Card
from datetime import date
import re
import pandas as pd

def auto_categorize(description):
    desc = description.lower()
    if any(w in desc for w in ['netflix', 'spotify', 'hulu', 'disney', 'amazon prime', 'apple', 'subscription']):
        return 'Subscriptions'
    if any(w in desc for w in ['uber', 'lyft', 'metro', 'transit', 'gas', 'fuel', 'parking', 'transport']):
        return 'Transport'
    if any(w in desc for w in ['whole foods', 'trader joe', 'kroger', 'safeway', 'grocery', 'supermarket', 'walmart', 'costco']):
        return 'Groceries'
    if any(w in desc for w in ['restaurant', 'mcdonald', 'starbucks', 'chipotle', 'doordash', 'grubhub', 'dining', 'cafe', 'coffee', 'pizza', 'sushi']):
        return 'Dining'
    if any(w in desc for w in ['amazon', 'target', 'zara', 'h&m', 'shopping', 'store', 'mall', 'purchase']):
        return 'Shopping'
    if any(w in desc for w in ['salary', 'payroll', 'deposit', 'income', 'venmo', 'zelle', 'transfer in']):
        return 'Income'
    if any(w in desc for w in ['rent', 'mortgage', 'lease']):
        return 'Housing'
    if any(w in desc for w in ['gym', 'fitness', 'health', 'doctor', 'pharmacy', 'medical']):
        return 'Health'
    return 'Other'

main = Blueprint('main', __name__)

# SIGNUP
@main.route('/api/signup', methods=['POST'])
def signup():
    data = request.get_json()
    first_name = data.get('first_name', '').strip()
    last_name = data.get('last_name', '').strip()
    email = data.get('email', '').strip()
    password = data.get('password', '')
    dob = data.get('dob', '')
    phone = data.get('phone', '').strip()
    country = data.get('country', '').strip()

    if not all([first_name, last_name, email, password, dob, phone, country]):
        return jsonify({'error': 'All fields are required'}), 400
    if not re.match(r'^[\w\.-]+@[\w\.-]+\.\w{2,}$', email):
        return jsonify({'error': 'Invalid email address'}), 400
    if len(password) < 8:
        return jsonify({'error': 'Password must be at least 8 characters'}), 400
    if not re.search(r'\d', password):
        return jsonify({'error': 'Password must contain at least one number'}), 400
    if not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
        return jsonify({'error': 'Password must contain at least one special character'}), 400

    try:
        birth_date = date.fromisoformat(dob)
        today = date.today()
        age = today.year - birth_date.year - ((today.month, today.day) < (birth_date.month, birth_date.day))
        if age < 18:
            return jsonify({'error': 'You must be at least 18 years old'}), 400
    except ValueError:
        return jsonify({'error': 'Invalid date of birth'}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({'error': 'Email already exists'}), 400

    hashed_password = generate_password_hash(password)
    new_user = User(
        first_name=first_name, last_name=last_name,
        email=email, password=hashed_password,
        dob=dob, phone=phone, country=country
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify({'message': 'Account created successfully'}), 201


# LOGIN
@main.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password, password):
        return jsonify({'error': 'Invalid email or password'}), 401
    token = create_access_token(identity=str(user.id))
    return jsonify({'token': token}), 200


# GET TRANSACTIONS
@main.route('/api/transactions', methods=['GET'])
@jwt_required()
def get_transactions():
    user_id = get_jwt_identity()
    transactions = Transaction.query.filter_by(user_id=user_id).all()
    return jsonify([{
        'id': t.id,
        'date': t.date,
        'description': t.description,
        'amount': t.amount,
        'category': t.category
    } for t in transactions])


# ADD TRANSACTION
@main.route('/api/transactions', methods=['POST'])
@jwt_required()
def add_transaction():
    user_id = get_jwt_identity()
    data = request.get_json()

    category = data.get('category', '')
    if not category or category == 'auto':
        category = auto_categorize(data.get('description', ''))

    new_transaction = Transaction(
        date=data['date'],
        description=data['description'],
        amount=data['amount'],
        category=category,
        user_id=user_id
    )
    db.session.add(new_transaction)
    db.session.commit()
    return jsonify({'message': 'Transaction saved', 'category': category}), 201


# SPENDING SUMMARY
@main.route('/api/summary', methods=['GET'])
@jwt_required()
def get_summary():
    user_id = get_jwt_identity()
    transactions = Transaction.query.filter_by(user_id=user_id).all()
    if not transactions:
        return jsonify({}), 200
    data = [{'category': t.category, 'amount': t.amount} for t in transactions]
    df = pd.DataFrame(data)
    expenses = df[df['amount'] < 0]
    summary = expenses.groupby('category')['amount'].sum().to_dict()
    return jsonify(summary), 200


# MONTHLY SUMMARY
@main.route('/api/monthly-summary', methods=['GET'])
@jwt_required()
def get_monthly_summary():
    user_id = get_jwt_identity()
    transactions = Transaction.query.filter_by(user_id=user_id).all()
    if not transactions:
        return jsonify([]), 200
    data = [{'date': t.date, 'amount': t.amount} for t in transactions]
    df = pd.DataFrame(data)
    df['date'] = pd.to_datetime(df['date'])
    df['month'] = df['date'].dt.strftime('%b %Y')
    expenses = df[df['amount'] < 0].groupby('month')['amount'].sum().abs()
    income = df[df['amount'] > 0].groupby('month')['amount'].sum()
    months = sorted(set(expenses.index.tolist() + income.index.tolist()))
    result = [{'month': m, 'expenses': round(expenses.get(m, 0), 2), 'income': round(income.get(m, 0), 2)} for m in months]
    return jsonify(result), 200


# OVERVIEW STATS
@main.route('/api/overview', methods=['GET'])
@jwt_required()
def get_overview():
    user_id = get_jwt_identity()
    transactions = Transaction.query.filter_by(user_id=user_id).all()
    if not transactions:
        return jsonify({
            'total_spent': 0, 'total_income': 0,
            'net_balance': 0, 'top_category': 'N/A'
        }), 200
    data = [{'category': t.category, 'amount': t.amount} for t in transactions]
    df = pd.DataFrame(data)
    total_spent = abs(df[df['amount'] < 0]['amount'].sum())
    total_income = df[df['amount'] > 0]['amount'].sum()
    net_balance = total_income - total_spent
    expenses_by_cat = df[df['amount'] < 0].groupby('category')['amount'].sum().abs()
    top_category = expenses_by_cat.idxmax() if not expenses_by_cat.empty else 'N/A'
    return jsonify({
        'total_spent': round(total_spent, 2),
        'total_income': round(total_income, 2),
        'net_balance': round(net_balance, 2),
        'top_category': top_category
    }), 200
    
    # UPLOAD STATEMENT
@main.route('/api/upload-statement', methods=['POST'])
@jwt_required()
def upload_statement():
    user_id = get_jwt_identity()

    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['file']
    if not file.filename.endswith('.csv'):
        return jsonify({'error': 'Only CSV files are supported'}), 400

    try:
        df = pd.read_csv(file)
        df.columns = df.columns.str.strip().str.lower()

        # Try to find date, description, amount columns
        date_col = next((c for c in df.columns if 'date' in c), None)
        desc_col = next((c for c in df.columns if any(w in c for w in ['desc', 'narration', 'particular', 'detail', 'memo', 'name'])), None)
        amount_col = next((c for c in df.columns if any(w in c for w in ['amount', 'debit', 'credit', 'sum', 'value'])), None)

        if not all([date_col, desc_col, amount_col]):
            return jsonify({'error': 'Could not detect columns. CSV needs date, description, and amount columns.'}), 400

        imported = 0
        for _, row in df.iterrows():
            try:
                amount = float(str(row[amount_col]).replace(',', '').replace('$', ''))
                description = str(row[desc_col]).strip()
                date_val = str(row[date_col]).strip()
                category = auto_categorize(description)

                t = Transaction(
                    date=date_val,
                    description=description,
                    amount=amount,
                    category=category,
                    user_id=user_id
                )
                db.session.add(t)
                imported += 1
            except:
                continue

        db.session.commit()
        return jsonify({'message': f'{imported} transactions imported successfully', 'count': imported}), 201

    except Exception as e:
        return jsonify({'error': f'Failed to parse CSV: {str(e)}'}), 400
    
    # GET CARDS
@main.route('/api/cards', methods=['GET'])
@jwt_required()
def get_cards():
    user_id = get_jwt_identity()
    cards = Card.query.filter_by(user_id=user_id).all()
    result = []
    for c in cards:
        transactions = Transaction.query.filter_by(card_id=c.id).all()
        total_spent = abs(sum(t.amount for t in transactions if t.amount < 0))
        result.append({
            'id': c.id,
            'name': c.name,
            'bank': c.bank,
            'card_type': c.card_type,
            'last_four': c.last_four,
            'color': c.color,
            'total_spent': round(total_spent, 2),
            'transaction_count': len(transactions)
        })
    return jsonify(result), 200


# ADD CARD
@main.route('/api/cards', methods=['POST'])
@jwt_required()
def add_card():
    user_id = get_jwt_identity()
    data = request.get_json()

    if not data.get('name') or not data.get('bank'):
        return jsonify({'error': 'Card name and bank are required'}), 400

    card = Card(
        name=data['name'],
        bank=data['bank'],
        card_type=data.get('card_type', 'credit'),
        last_four=data.get('last_four', ''),
        color=data.get('color', '#3b82f6'),
        user_id=user_id
    )
    db.session.add(card)
    db.session.commit()
    return jsonify({'message': 'Card added', 'id': card.id}), 201


# DELETE CARD
@main.route('/api/cards/<int:card_id>', methods=['DELETE'])
@jwt_required()
def delete_card(card_id):
    user_id = get_jwt_identity()
    card = Card.query.filter_by(id=card_id, user_id=user_id).first()
    if not card:
        return jsonify({'error': 'Card not found'}), 404
    db.session.delete(card)
    db.session.commit()
    return jsonify({'message': 'Card deleted'}), 200