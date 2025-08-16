from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/calc")
def calc():
    try: 
        a = request.args.get("a", default=0, type=int)
        b = request.args.get("b", default=0, type=int)
        op = request.args.get("op", default="add")

        if op == "add":
            result = a+b
        elif op == "sub":
            result = a-b
        elif op == "mult":
            result = a*b
        elif op == "divide":
            result = a/b if b != 0 else "Error: divide by zero"
        else:
            return jsonify({"error": "Unknown Operation"}), 400
        
        return jsonify({"result": result})
    except ValueError:
        return jsonify({"error": "Invalid Numbers"}), 400


if __name__ == "__main__":
    app.run(debug=True)