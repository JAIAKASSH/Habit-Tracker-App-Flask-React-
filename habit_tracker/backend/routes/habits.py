from flask import Blueprint, request, jsonify
from models import db, Habit, HabitLog

habit_routes = Blueprint('habit_routes', __name__)

# Add a new habit
@habit_routes.route('/habits', methods=['POST'])
def add_habit():
    data = request.get_json()
    new_habit = Habit(name=data['name'])
    db.session.add(new_habit)
    db.session.commit()
    return jsonify({'message': 'Habit added'}), 201

# Get all habits
@habit_routes.route('/habits', methods=['GET'])
def get_habits():
    habits = Habit.query.all()
    return jsonify([{'id': h.id, 'name': h.name} for h in habits])

# Log a habit for a specific date
@habit_routes.route('/logs', methods=['POST'])
def log_habit():
    data = request.get_json()
    log = HabitLog(habit_id=data['habit_id'], date=data['date'], status=data['status'])
    db.session.add(log)
    db.session.commit()
    return jsonify({'message': 'Habit logged'}), 201

# Get logs for a habit (used in heatmap)
@habit_routes.route('/logs/<int:habit_id>', methods=['GET'])
def get_logs(habit_id):
    logs = HabitLog.query.filter_by(habit_id=habit_id).all()
    return jsonify([{'date': l.date, 'status': l.status} for l in logs])
