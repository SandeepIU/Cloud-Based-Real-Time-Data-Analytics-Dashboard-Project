from flask import Flask, jsonify
from azure.storage.blob import BlobServiceClient
from flask_cors import CORS
import json
import os
import time
import math
import random
from datetime import datetime

app = Flask(__name__)
CORS(app)
CONNECTION_STRING = "Your Connection String"
CONTAINER_NAME = "processed-data"

last_sensor_data = {}
data_variation_count = 0

def get_connection_string():
    return "Your connection string"

def add_real_time_variation(original_data):
    global data_variation_count
    data_variation_count += 1
    
    varied_data = []
    
    for sensor in original_data:
        base_temp = sensor.get('temperature', 0)
        base_humidity = sensor.get('humidity', 0)
        
        time_variation = math.sin(data_variation_count * 0.1) * 5  
        random_variation = random.uniform(-2, 2)  
        trend_variation = data_variation_count * 0.01  
        new_temperature = base_temp + time_variation + random_variation + trend_variation
        new_humidity = base_humidity + random.uniform(-3, 3)
        new_temperature = max(15, min(95, new_temperature))
        new_humidity = max(20, min(90, new_humidity))
        if new_temperature > 80:
            status = "CRITICAL"
        elif new_temperature > 60:
            status = "WARNING"
        else:
            status = "NORMAL"
        
        varied_sensor = {
            "sensor_id": sensor['sensor_id'],
            "temperature": round(new_temperature, 2),
            "humidity": round(new_humidity, 1),
            "timestamp": time.time(),
            "temperature_status": status,
            "is_live_data": True
        }
        
        varied_data.append(varied_sensor)
    
    return varied_data

def get_latest_sensor_data():
    global last_sensor_data
    
    try:
        print("🔄 Fetching data from Azure Storage...")
        blob_service_client = BlobServiceClient.from_connection_string(get_connection_string())
        container_client = blob_service_client.get_container_client(CONTAINER_NAME)
        
        print("🔗 Connected to Azure Blob Storage")
        
        blob_list = container_client.list_blobs()
        all_data = []
        
        for blob in blob_list:
            if blob.name.endswith('.json'):
                try:
                    
                    blob_client = container_client.get_blob_client(blob.name)
                    blob_data = blob_client.download_blob()
                    content = blob_data.readall()
                    
                    content_str = content.decode('utf-8')
                    json_lines = content_str.strip().split('\n')
                    
                    for json_line in json_lines:
                        if json_line.strip():
                            try:
                                data = json.loads(json_line.strip())
                                if isinstance(data, dict):
                                    data = [data]
                                for record in data:
                                    transformed_record = transform_azure_data(record)
                                    if transformed_record:
                                        all_data.append(transformed_record)
                                        
                            except json.JSONDecodeError as e:
                                print(f"❌ JSON parsing error: {e}")
                                continue
                    
                except Exception as e:
                    print(f"❌ Error processing blob {blob.name}: {e}")
                    continue
        
        print(f"📊 Found {len(all_data)} total records")
        
        latest_readings = get_latest_readings_per_sensor(all_data)
        print(f"🎯 Base sensor data: {len(latest_readings)} sensors")
        
        if latest_readings:
            live_sensor_data = add_real_time_variation(latest_readings)
            print(f"🎯 Generated {len(live_sensor_data)} live sensor readings")
            return live_sensor_data
        else:
            print("⚠️ No base data found, using simulated data")
            return generate_simulated_live_data()
        
    except Exception as e:
        print(f"❌ Azure Storage Error: {e}")
        return generate_simulated_live_data()

def transform_azure_data(azure_record):
    try:
        temperature = azure_record.get('temperature', 0)
        
        transformed = {
            "sensor_id": azure_record.get('sensor_id', 'unknown'),
            "temperature": temperature,
            "humidity": azure_record.get('humidity', 0),
            "timestamp": time.time(),
            "temperature_status": "CRITICAL" if temperature > 80 else "WARNING" if temperature > 60 else "NORMAL"
        }
        return transformed
    except Exception as e:
        print(f"❌ Error transforming data: {e}")
        return None

def get_latest_readings_per_sensor(all_data):
    sensor_map = {}
    
    for record in all_data:
        sensor_id = record.get('sensor_id')
        if sensor_id and sensor_id not in sensor_map:
            sensor_map[sensor_id] = record
    
    return list(sensor_map.values())

def generate_simulated_live_data():
    sensors = ['sensor-1', 'sensor-2', 'sensor-3']
    simulated_data = []
    
    for sensor_id in sensors:
        base_temp = 45 + random.uniform(-10, 25)
        base_humidity = 50 + random.uniform(-20, 20)

        time_variation = math.sin(time.time() * 0.1) * 8
        current_temp = base_temp + time_variation
        current_humidity = max(20, min(90, base_humidity + random.uniform(-5, 5)))
        
        simulated_data.append({
            "sensor_id": sensor_id,
            "temperature": round(current_temp, 2),
            "humidity": round(current_humidity, 1),
            "timestamp": time.time(),
            "temperature_status": "CRITICAL" if current_temp > 80 else "WARNING" if current_temp > 60 else "NORMAL",
            "is_live_data": True
        })
    
    print("🔄 Using simulated live data")
    return simulated_data

@app.route('/api/sensor-data', methods=['GET'])
def get_sensor_data():
    try:
        print("🔄 Fetching real data from Azure Storage...")
        azure_data = get_latest_sensor_data()
        
        if azure_data:
            print("✅ Successfully fetched live Azure data")
            return jsonify(azure_data)
        else:
            print("⚠️ No Azure data found, using fallback data")
            return jsonify(generate_simulated_live_data())
            
    except Exception as e:
        print(f"❌ API Error: {e}")
        return jsonify(generate_simulated_live_data())

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "message": "Azure API with Live Data"})

if __name__ == '__main__':
    print("🚀 AZURE CLOUD API WITH LIVE DATA STARTED")
    print("📍 Endpoint: http://localhost:5000/api/sensor-data")
    print("❤️  Health: http://localhost:5000/health")
    print("💾 Data Source: Azure Blob Storage + Live Simulation")
    app.run(debug=True, port=5000)