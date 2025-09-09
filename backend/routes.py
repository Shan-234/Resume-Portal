from flask import Blueprint, request
from pymongo import MongoClient
from dotenv import load_dotenv
import os
from datetime import datetime

routes_bp = Blueprint('routes', __name__)

load_dotenv()
connection_string = os.getenv("CONNECTION_STRING")
client = MongoClient(connection_string)
portfolio_db = client.get_database("portfolio_data")

@routes_bp.route('/')
def index():
    return "Welcome to the Resume Portal API!"

@routes_bp.route('/get_education', methods=['GET'])
def get_education():
    
    return []

@routes_bp.route('/get_experiences', methods=['GET'])
def get_experiences():
    return []

@routes_bp.route('/get_projects', methods=['GET'])
def get_projects():
    return []

@routes_bp.route('/get_certifications', methods=['GET'])
def get_certifications():
    return []

@routes_bp.route('/get_skills', methods=['GET'])
def get_skills():
    return []

@routes_bp.route('/get_contact_info', methods=['GET'])
def get_contact_info():
    return []

@routes_bp.route('/add_education', methods=['POST'])
def add_education():
    data = request.json
    if data:
        result = portfolio_db.education.insert_one(data)
        return {"status": "success", "id": str(result.inserted_id)}
    
    return {"status": "error", "message": "An error occurred while adding to database."}, 400

@routes_bp.route('/add_experience', methods=['POST'])
def add_experience():
    data = request.json
    return None

@routes_bp.route('/add_project', methods=['POST'])
def add_project():
    data = request.json
    return None

@routes_bp.route('/add_skill', methods=['POST'])
def add_skill():
    data = request.json
    return None

@routes_bp.route('/delete_education', methods=['POST'])
def delete_education():
    data = request.json
    return None

@routes_bp.route('/delete_experience', methods=['POST'])
def delete_experience():
    data = request.json
    return None

@routes_bp.route('/delete_project', methods=['POST'])
def delete_project():
    data = request.json
    return None

@routes_bp.route('/delete_skill', methods=['POST'])
def delete_skill():
    data = request.json
    return None

@routes_bp.route('/update_education', methods=['POST'])
def update_education():
    data = request.json
    return None

@routes_bp.route('/update_experience', methods=['POST'])
def update_experience():
    data = request.json
    return None

@routes_bp.route('/update_project', methods=['POST'])
def update_project():
    data = request.json
    return None

@routes_bp.route('/update_skill', methods=['POST'])
def update_skill():
    data = request.json
    return None