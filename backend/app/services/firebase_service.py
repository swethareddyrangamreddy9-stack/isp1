import json
from typing import Any, Dict, Optional

import firebase_admin
from firebase_admin import credentials, firestore

from app.core.config import get_settings


class FirebaseService:
    def __init__(self) -> None:
        self.settings = get_settings()
        self._db = None
        self._memory_store: Dict[str, Dict[str, Any]] = {}

    @property
    def db(self):
        if self._db is not None:
            return self._db
        if not self.settings.firebase_credentials_json:
            return None
        if not firebase_admin._apps:
            cred_dict = json.loads(self.settings.firebase_credentials_json)
            cred = credentials.Certificate(cred_dict)
            firebase_admin.initialize_app(cred, {"projectId": self.settings.firebase_project_id})
        self._db = firestore.client()
        return self._db

    async def add_document(self, collection: str, data: Dict[str, Any], doc_id: Optional[str] = None) -> str:
        db = self.db
        if db:
            ref = db.collection(collection).document(doc_id) if doc_id else db.collection(collection).document()
            ref.set(data)
            return ref.id
        doc_id = doc_id or data.get("id") or f"demo-{len(self._memory_store) + 1}"
        self._memory_store.setdefault(collection, {})[doc_id] = data
        return doc_id

    async def list_documents(self, collection: str, user_id: Optional[str] = None) -> list[Dict[str, Any]]:
        db = self.db
        if db:
            query = db.collection(collection)
            if user_id:
                query = query.where("user_id", "==", user_id)
            return [doc.to_dict() | {"id": doc.id} for doc in query.stream()]
        docs = list(self._memory_store.get(collection, {}).values())
        return [doc for doc in docs if not user_id or doc.get("user_id") == user_id]


firebase_service = FirebaseService()
