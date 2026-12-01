def safe_divide(numerator, denominator):
    try:
        result = numerator / denominator
    except ZeroDivisionError:
        return "Cannot divide by zero."
    except TypeError:
        return "Both numerator and denominator must be numbers."
    except:
        return "An unexpected error occurred."
    else:
        return result

print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(safe_divide(10, "a"))
print(safe_divide("a", 2))