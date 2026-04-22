from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
import random
import datetime

app = FastAPI(title="Aura Sustainability API")

class EnergyData(BaseModel):
    timestamp: str
    consumption: float  # in kWh
    savings: float      # in kWh
    device: str

@app.get("/stats")
async def get_stats():
    # Simulate real-time sensor data
    now = datetime.datetime.now()
    data = []
    for i in range(12):
        time_point = now - datetime.timedelta(hours=i)
        data.append({
            "timestamp": time_point.strftime("%H:%M"),
            "consumption": round(random.uniform(20.0, 50.0), 2),
            "savings": round(random.uniform(2.0, 8.0), 2),
            "device": random.choice(["HVAC", "Lighting", "Compute", "Elevators"])
        })
    return {
        "current_usage": round(random.uniform(30.0, 45.0), 2),
        "daily_efficiency": 94.2,
        "optimization_tip": "Reduce HVAC output in Zone B to save 4kWh.",
        "history": data[::-1]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)
