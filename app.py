import logging
from flask import Flask
from flask_cors import CORS

from config import CORS_ORIGINS
from routes.auth import auth_bp
from routes.newsletter import newsletter_bp
from routes.projects import projects_bp
from routes.analytics import analytics_bp
from routes.chm import chm_bp

logging.basicConfig(level=logging.INFO)

app = Flask(__name__)
CORS(app, origins=CORS_ORIGINS)

app.register_blueprint(auth_bp, url_prefix='/api')
app.register_blueprint(newsletter_bp, url_prefix='/api')
app.register_blueprint(projects_bp, url_prefix='/api')
app.register_blueprint(analytics_bp, url_prefix='/api/gee')
app.register_blueprint(chm_bp, url_prefix='/api/chm')

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
