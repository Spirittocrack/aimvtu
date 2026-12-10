# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"""Compatibility alias for cup-with-handle detector entrypoint."""

from app.analysis.patterns.cup_handle import CupHandleDetector


class CupWithHandleDetector(CupHandleDetector):
    """Backward-compatible name retained for existing imports."""
