
""" Proyecto: APP_WEB_FULL_STACK_SHG Módulo SmartField 
 Shirly Shouster Contreras"""

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel
from typing import List, Optional

DATABASE_URL = "sqlite:///./shg_smartfield.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class OrderModel(Base):
    __tablename__ = "orders"
    id = Column(String, primary_key=True, index=True)
    client = Column(String, index=True)
    phone = Column(String)
    type = Column(String)
    location = Column(String)
    tech = Column(String)
    status = Column(String)
    time_saved = Column(String)

class InventoryModel(Base):
    __tablename__ = "inventory"
    id = Column(String, primary_key=True, index=True)
    name = Column(String)
    category = Column(String)
    stock = Column(Integer)
    minReq = Column(Integer)

class ScanLogModel(Base):
    __tablename__ = "scan_logs"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    item_id = Column(String)
    item_name = Column(String)
    scan_type = Column(String)
    qty = Column(Integer)
    time = Column(String)

Base.metadata.create_all(bind=engine)

app = FastAPI(title="SHG SmartField API", version="4.5")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    db = SessionLocal()
    if not db.query(OrderModel).first():
        default_orders = [
            OrderModel(id="ORD-2026-088", client="Banco de Bogotá (Chicó)", phone="+57 601 381 4000", type="Instalación Fibra / UTP", location="Cra 11 # 93-12, Chapinero", tech="Carlos Mendoza", status="En Ruta", time_saved="45 min"),
            OrderModel(id="ORD-2026-087", client="Clínica Santa Fe", phone="+57 601 608 0000", type="Mantenimiento Rack N3", location="Av 9 # 116-20, Usaquén", tech="Andrés Silva", status="En Ejecución", time_saved="30 min"),
            OrderModel(id="ORD-2026-086", client="Zona Franca Fontibón", phone="+57 601 425 3000", type="Auditoría Ciberseguridad", location="Calle 13 # 135-20, Fontibón", tech="Diego Torres", status="Pendiente", time_saved="0 min"),
            OrderModel(id="ORD-2026-085", client="Centro Mediatel Salitre", phone="+57 601 593 1000", type="Soporte Redes WiFi", location="Av El Dorado # 68B-31, Teusaquillo", tech="Luisa Gómez", status="Completada", time_saved="60 min"),
            OrderModel(id="ORD-2026-084", client="Edificio Torre Central", phone="+57 601 315 9000", type="Cableado Estructurado", location="Calle 26 # 57-41, Teusaquillo", tech="Felipe Morales", status="Pendiente", time_saved="15 min")
        ]
        db.add_all(default_orders)

    if not db.query(InventoryModel).first():
        default_inv = [
            InventoryModel(id="SKU-C6A", name="Patch Cord Cat6a 2m (Azul)", category="Cableado", stock=120, minReq=40),
            InventoryModel(id="SKU-RJ45", name="Conectores RJ45 AMP Cat6a", category="Conectividad", stock=15, minReq=50),
            InventoryModel(id="SKU-CAN", name="Canaleta 40x22mm con Adhesivo", category="Canalización", stock=85, minReq=30),
            InventoryModel(id="SKU-FO", name="Jumper Fibra LC-LC 3m", category="Fibra Óptica", stock=6, minReq=15)
        ]
        db.add_all(default_inv)
    
    db.commit()
    db.close()

init_db()

class OrderSchema(BaseModel):
    id: str
    client: str
    phone: str
    type: str
    location: str
    tech: str
    status: str
    time_saved: Optional[str] = "0 min"

    class Config:
        from_attributes = True

@app.get("/api/orders", response_model=List[OrderSchema])
def get_orders(db: Session = Depends(get_db)):
    return db.query(OrderModel).all()

@app.post("/api/orders", response_model=OrderSchema)
def create_order(order: OrderSchema, db: Session = Depends(get_db)):
    db_order = OrderModel(**order.dict())
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    return db_order

@app.put("/api/orders/{order_id}/advance")
def advance_order(order_id: str, db: Session = Depends(get_db)):
    order = db.query(OrderModel).filter(OrderModel.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Orden no encontrada")
    
    if order.status == "Pendiente": order.status = "En Ruta"; order.time_saved = "15 min"
    elif order.status == "En Ruta": order.status = "En Ejecución"; order.time_saved = "30 min"
    elif order.status == "En Ejecución": order.status = "Completada"; order.time_saved = "45 min"
    else: order.status = "Pendiente"; order.time_saved = "0 min"
        
    db.commit()
    db.refresh(order)
    return order

@app.get("/api/inventory")
def get_inventory(db: Session = Depends(get_db)):
    return db.query(InventoryModel).all()

@app.get("/api/scan-logs")
def get_scan_logs(db: Session = Depends(get_db)):
    return db.query(ScanLogModel).order_by(ScanLogModel.id.desc()).all()