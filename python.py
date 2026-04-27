import json
import random
from urllib.parse import quote

# ===== DADOS DOS PRODUTOS =====
products = [
    {"id": 1, "name": "Pizza Margherita", "category": "tradicional", "price": 35.0, "description": "Molho de tomate..."},
    {"id": 2, "name": "Pizza Pepperoni", "category": "tradicional", "price": 38.0, "description": "Molho de tomate..."},
    {"id": 3, "name": "Pizza Quatro Queijos", "category": "especial", "price": 42.0, "description": "Mozzarela..."},
    {"id": 4, "name": "Pizza Frango com Catupiry", "category": "especial", "price": 40.0, "description": "Frango desfiado..."},
    {"id": 5, "name": "Pizza Vegetariana", "category": "especial", "price": 36.0, "description": "Brócolis..."},
    {"id": 6, "name": "Pizza Chocolate com Morango", "category": "doce", "price": 32.0, "description": "Chocolate..."},
    {"id": 7, "name": "Pizza Banana com Canela", "category": "doce", "price": 30.0, "description": "Banana..."},
    {"id": 8, "name": "Pizza Calabresa", "category": "tradicional", "price": 37.0, "description": "Calabresa fatiada..."}
]

# ===== CARRINHO (Simulação de Estado) =====
cart = []

# ===== FUNÇÕES AUXILIARES =====

def format_price(price):
    """Equivalente ao formatPrice do JS"""
    return f"R$ {price:,.2f}".replace(".", "X").replace(",", ".").replace("X", ",")

def get_cart_total():
    """Equivalente ao cart.reduce em JS"""
    return sum(item['price'] * item['quantity'] for item in cart)

def add_to_cart(product_id, quantity):
    """Adiciona produto ao carrinho"""
    product = next((p for p in products if p['id'] == product_id), None)
    if not product:
        return "Produto não encontrado"

    existing_item = next((item for item in cart if item['id'] == product_id), None)

    if existing_item:
        existing_item['quantity'] += quantity
    else:
        cart.append({
            "id": product['id'],
            "name": product['name'],
            "price": product['price'],
            "quantity": quantity
        })
    return f"{product['name']} adicionado!"

# ===== LÓGICA DE PEDIDO (WHATSAPP) =====

def generate_whatsapp_link(customer_data):
    subtotal = get_cart_total()
    delivery = 5.0
    total = subtotal + delivery
    order_number = random.randint(1000, 9999)

    message = f"*NOVO PEDIDO - PIZZARIA DELÍCIA*\n\n"
    message += f"📋 *Pedido nº {order_number}*\n\n"
    message += f"👤 *Cliente:* {customer_data['name']}\n"
    message += f"📱 *Telefone:* {customer_data['phone']}\n\n"

    message += "🍕 *Itens:*\n"
    for item in cart:
        item_total = item['price'] * item['quantity']
        message += f"  • {item['quantity']}x {item['name']} - {format_price(item_total)}\n"

    message += f"\n💰 *Valores:*\n"
    message += f"  Subtotal: {format_price(subtotal)}\n"
    message += f"  Entrega: {format_price(delivery)}\n"
    message += f"  *Total: {format_price(total)}*\n\n"

    message += f"📍 *Endereço:* {customer_data['address']}, {customer_data['city']}\n"
    
    if customer_data.get('obs'):
        message += f"📝 *Obs:* {customer_data['obs']}\n"

    # URL Encode para o link do WhatsApp
    link = f"https://wa.me/5511987654321?text={quote(message)}"
    return link

# ===== EXEMPLO DE USO =====
if __name__ == "__main__":
    # 1. Adicionando itens
    add_to_cart(1, 2)  # 2 Margheritas
    add_to_cart(8, 1)  # 1 Calabresa

    # 2. Dados do cliente
    cliente = {
        "name": "João Silva",
        "phone": "11999999999",
        "address": "Rua das Flores, 123",
        "city": "São Paulo",
        "obs": "Sem cebola na calabresa"
    }

    # 3. Gerando link final
    print("Link para o WhatsApp:")
    print(generate_whatsapp_link(cliente))