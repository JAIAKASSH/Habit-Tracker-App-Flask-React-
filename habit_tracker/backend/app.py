from flask import Flask
from flask_cors import CORS
from models import db
from routes.habits import habit_routes

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///habit.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

CORS(app)  # Allow frontend to connect
db.init_app(app)

# Register routes
app.register_blueprint(habit_routes)

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
