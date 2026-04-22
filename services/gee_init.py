import logging
import os

import requests

logger = logging.getLogger(__name__)

_MODELS_READY = False


def init_models():
    global _MODELS_READY
    if _MODELS_READY:
        return

    base = os.environ.get("SYLITHE_MODEL_BASE", "https://ml.sylithe.com/v2")
    try:
        resp = requests.get(f"{base}/health", timeout=5)
        if resp.ok:
            logger.info("Sylithe ML model server reachable")
        else:
            logger.warning("Model server returned non-2xx — local inference will be used")
    except Exception as e:
        logger.info(f"Model server offline — local inference active: {e}")

    _MODELS_READY = True
