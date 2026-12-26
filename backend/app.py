# نستورد Flask، وjsonify اللي ترجع الرد بصيغة JSON
from flask import Flask, jsonify

# ننشئ تطبيق Flask
app = Flask(__name__)


# endpoint يتأكد إن السيرفر شغّال، والفرونت يقدر يجربه
@app.route("/health")
def health():
    return jsonify ({"status": "ok"})
