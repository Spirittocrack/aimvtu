# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"""Shared SQLAlchemy column types for backend models."""

from sqlalchemy import JSON
from sqlalchemy.dialects.postgresql import JSONB


JsonColumn = JSON().with_variant(JSONB(), "postgresql")
