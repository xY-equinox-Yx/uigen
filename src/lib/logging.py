import logging
import sys

# Configure the logger
logger = logging.getLogger("uigen_logger")
logger.setLevel(logging.ERROR)
handler = logging.StreamHandler(sys.stderr)
formatter = logging.Formatter('%(asctime)s - %(levelname)s - %(message)s')
handler.setFormatter(formatter)
logger.addHandler(handler)


def log_error(message: str, exc: Exception = None):
    """Log an error message, optionally with an exception."""
    if exc:
        logger.error(f"{message}: {exc}")
    else:
        logger.error(message)
