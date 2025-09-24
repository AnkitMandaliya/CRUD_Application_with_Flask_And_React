from flask import Flask, jsonify, request
from flask_pymongo import PyMongo
from bson.objectid import ObjectId
from flask_cors import CORS

app = Flask(__name__)
app.config["MONGO_URI"] = "mongodb://localhost:27017/myDatabase"
mongo = PyMongo(app)

# Allow React frontend
CORS(app, resources={r"/*": {"origins": "http://localhost:5173"}})

db = mongo.db.users

@app.route("/")
def home():
    return "Welcome to the User API"

@app.route('/users', methods=['POST','GET'])
def getUsers():
    if request.method == 'GET':
        users = []
        for user in db.find():
            users.append({
                'id': str(user['_id']),
                'name': user['name'],
                'email': user['email'],
                'contact': user.get('contact', ''),
                'address': user.get('address', '')
            })
        return jsonify(users)

    elif request.method == 'POST':
        result = db.insert_one({
            'name': request.json['name'],
            'email': request.json['email'],
            'contact': request.json['contact'],
            'address': request.json['address']
        })
        return jsonify(str(result.inserted_id))

@app.route('/users/<id>', methods=['GET', 'PUT', 'DELETE'])
def getUser(id):
    if request.method == 'GET':
        user = db.find_one({'_id': ObjectId(id)})
        if user:
            return jsonify({
                'id': str(user['_id']),
                'name': user['name'],
                'email': user['email'],
                'contact': user.get('contact', ''),
                'address': user.get('address', '')
            })
        else:
            return jsonify({'error': 'User not found'}), 404

    elif request.method == 'PUT':
        db.update_one({'_id': ObjectId(id)}, {'$set': {
            'name': request.json['name'],
            'email': request.json['email'],
            'contact': request.json['contact'],
            'address': request.json['address']
        }})
        return jsonify({'message': 'User updated'})

    elif request.method == 'DELETE':
        db.delete_one({'_id': ObjectId(id)})
        return jsonify({'message': 'User deleted'})

if __name__ == '__main__':
    app.run(debug=True)
