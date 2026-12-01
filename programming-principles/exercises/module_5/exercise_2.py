class NegativeValueError(Exception):
    def __init__(self, message):
        self.message = message
        super().__init__(self.message)

def check_positive(value):
    try:
        if value < 0:
            raise NegativeValueError(f"Negative value provided: {value}")
        else:
            print(f"Value is positive: {value}")
    except NegativeValueError as e:
        print(e)

check_positive(10)
check_positive(-5)