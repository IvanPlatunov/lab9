from flask import Flask, render_template, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate

app = Flask("Visited cities list")
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///project.db"
db = SQLAlchemy(app)
migrate = Migrate(app, db)


class City(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    city_name = db.Column(db.String(300))
    date = db.Column(db.String(100))

    def __repr__(self):
        return f"{self.id}. {self.city_name} - {self.date}."


@app.route("/")
def main():
    cities = City.query.all()
    return render_template("index.html", cities_list=cities)


@app.route("/get_cities")
def get_cities():
    try:
        cities = City.query.all()
        cities_list = [
            {"id": city.id, "city_name": city.city_name, "date": city.date}
            for city in cities
        ]
        return jsonify(cities_list), 200
    except Exception as e:
        return jsonify({"Error:": str(e)}), 500


@app.route("/add_city", methods=["POST"])
def add_city():
    try:
        data = request.json
        city = City(**data)
        db.session.add(city)
        db.session.commit()
        return jsonify({"message": "City added successfully", "id": city.id}), 201
    except Exception as e:
        return jsonify({"Error:": str(e)}), 400


@app.route("/clear_last", methods=["DELETE"])
def delete_last_cities():
    try:
        last_city = City.query.order_by(City.id.desc()).first()
        if not last_city:
            return jsonify({"Error:": "Found no cities to delete"}), 404
        db.session.delete(last_city)
        db.session.commit()
        return (
            jsonify(
                {"message": "City deleted successfully", "name:": last_city.city_name}
            ),
            201,
        )
    except Exception as e:
        db.session.rollback()
        return jsonify({"Error:": str(e)}), 500


@app.route("/clear_all", methods=["DELETE"])
def delete_all_cities():
    try:
        count = City.query.delete()
        db.session.commit()
        return (
            jsonify({"message": f"{count} cities list deleted successfully"}),
            201,
        )
    except Exception as e:
        db.session.rollback()
        return jsonify({"Error:": str(e)}), 500


if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
