class ShoppingCart:
    store_name = "Python Mart"
    def __init__(self, customer_name):
        self.customer_name = customer_name
        self.items = []

    def add_item(self, string):
        self.items.append(string)
        print(f"Item {string} added to the cart.")

    def __len__(self):
        return len(self.items)

    def __str__(self):
        return f"Cart for {self.customer_name}: {", ".join(self.items)}."

user_1 = ShoppingCart("Alice")

user_1.add_item("Apples")
user_1.add_item("Bread")
user_1.add_item("Milk")

obj_type = type(user_1)
isinstance_result = isinstance(user_1, ShoppingCart)
has_attributes = hasattr(user_1, "add_item") and hasattr(user_1, "store_name")
list_attributes = dir(user_1)
class_name = user_1.__class__.__name__
class_module = user_1.__class__.__module__

print(f"Object type: {obj_type}")
print(f"Is instance of ShoppingCart: {isinstance_result}")
print(f"Has required attributes: {has_attributes}")
print(f"List of all the attributes and methods of the object: {list_attributes}")

print(f"Dictionary of the object's attributes: {user_1.__dict__}")
print(f"Class name: {class_name}")
print(f"Class module: {class_module}")