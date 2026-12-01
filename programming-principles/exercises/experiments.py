import os
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

def generate_session_key():
    """Generates a cryptographically secure ephemeral symmetric session key."""
    return os.urandom(32) # 256-bit AES key

session_key = generate_session_key()
print(f"Ephemeral Session Key Established: {session_key.hex()[:16]}...")