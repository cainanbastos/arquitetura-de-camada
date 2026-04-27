from flask import Flask, jsonify, render_template
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app) # Libera o acesso para o seu site

# Função para conectar ao banco de dados
def conectar_bd():
    conn = sqlite3.connect('arquitetura.db')
    conn.row_factory = sqlite3.Row
    return conn

# Rota para carregar a página principal
@app.route('/')
def index():
    return render_template('index.html')

# Rota da API que o seu JavaScript vai chamar
@app.get('/api/produtos')
def listar_produtos():
    db = conectar_bd()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM produtos")
    produtos = [dict(row) for row in cursor.fetchall()]
    db.close()
    return jsonify(produtos)

if __name__ == '__main__':
    app.run(debug=True, port=5000)