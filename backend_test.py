#!/usr/bin/env python3
"""
Kunzite Motors Car Marketplace Backend API Tests
Tests all authentication and car management endpoints
"""

import requests
import json
import os
from datetime import datetime

# Configuration
BASE_URL = "https://kunzite-motors.preview.emergentagent.com/api"
TEST_USER_DATA = {
    "name": "Arjun Sharma",
    "email": "arjun.sharma@example.com", 
    "password": "secure123",
    "phone": "+91 9876543210"
}

TEST_CAR_DATA = {
    "brand": "Maruti",
    "model": "WagonR",
    "year": 2022,
    "price": 550000,
    "fuelType": "Petrol",
    "transmission": "Manual",
    "kmDriven": 15000,
    "city": "Delhi",
    "ownership": "First Owner",
    "description": "Well maintained car with all service records"
}

class KunziteMotorsAPITester:
    def __init__(self):
        self.session = requests.Session()
        self.auth_token = None
        self.test_car_id = None
        self.results = {
            "passed": 0,
            "failed": 0,
            "tests": []
        }
    
    def log_test(self, test_name, passed, message="", response_data=None):
        """Log test results"""
        status = "✅ PASS" if passed else "❌ FAIL"
        print(f"{status}: {test_name}")
        if message:
            print(f"   {message}")
        if response_data and not passed:
            print(f"   Response: {response_data}")
        print()
        
        self.results["tests"].append({
            "name": test_name,
            "passed": passed,
            "message": message,
            "response": response_data
        })
        
        if passed:
            self.results["passed"] += 1
        else:
            self.results["failed"] += 1
    
    def test_get_all_cars(self):
        """Test GET /api/cars - Should return 30 pre-populated cars"""
        try:
            response = self.session.get(f"{BASE_URL}/cars")
            
            if response.status_code == 200:
                cars = response.json()
                if len(cars) == 30:
                    self.log_test("GET /api/cars", True, f"Successfully retrieved {len(cars)} cars")
                    
                    # Verify car structure
                    if cars and all(key in cars[0] for key in ['brand', 'model', 'year', 'price', 'city']):
                        self.log_test("Car data structure", True, "All required fields present")
                    else:
                        self.log_test("Car data structure", False, "Missing required fields in car data")
                else:
                    self.log_test("GET /api/cars", False, f"Expected 30 cars, got {len(cars)}")
            else:
                self.log_test("GET /api/cars", False, f"Status: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("GET /api/cars", False, f"Exception: {str(e)}")
    
    def test_get_filters(self):
        """Test GET /api/filters - Should return filter options"""
        try:
            response = self.session.get(f"{BASE_URL}/filters")
            
            if response.status_code == 200:
                filters = response.json()
                required_keys = ['brands', 'cities', 'fuelTypes', 'years']
                
                if all(key in filters for key in required_keys):
                    brands_count = len(filters['brands'])
                    cities_count = len(filters['cities'])
                    fuel_types_count = len(filters['fuelTypes'])
                    years_count = len(filters['years'])
                    
                    self.log_test("GET /api/filters", True, 
                                f"Brands: {brands_count}, Cities: {cities_count}, Fuel Types: {fuel_types_count}, Years: {years_count}")
                else:
                    self.log_test("GET /api/filters", False, "Missing required filter keys", filters)
            else:
                self.log_test("GET /api/filters", False, f"Status: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("GET /api/filters", False, f"Exception: {str(e)}")
    
    def test_user_registration(self):
        """Test POST /api/auth/register"""
        try:
            response = self.session.post(f"{BASE_URL}/auth/register", json=TEST_USER_DATA)
            
            if response.status_code == 200:
                data = response.json()
                if 'token' in data and 'user' in data:
                    self.auth_token = data['token']
                    self.log_test("POST /api/auth/register", True, f"User registered: {data['user']['name']}")
                else:
                    self.log_test("POST /api/auth/register", False, "Missing token or user in response", data)
            else:
                # Check if user already exists
                if response.status_code == 400 and "already exists" in response.text:
                    self.log_test("POST /api/auth/register", True, "User already exists (expected for repeated tests)")
                else:
                    self.log_test("POST /api/auth/register", False, f"Status: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("POST /api/auth/register", False, f"Exception: {str(e)}")
    
    def test_user_login(self):
        """Test POST /api/auth/login"""
        try:
            login_data = {
                "email": TEST_USER_DATA["email"],
                "password": TEST_USER_DATA["password"]
            }
            response = self.session.post(f"{BASE_URL}/auth/login", json=login_data)
            
            if response.status_code == 200:
                data = response.json()
                if 'token' in data and 'user' in data:
                    self.auth_token = data['token']
                    self.log_test("POST /api/auth/login", True, f"Login successful: {data['user']['name']}")
                else:
                    self.log_test("POST /api/auth/login", False, "Missing token or user in response", data)
            else:
                self.log_test("POST /api/auth/login", False, f"Status: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("POST /api/auth/login", False, f"Exception: {str(e)}")
    
    def test_get_current_user(self):
        """Test GET /api/auth/me - Get current user with auth token"""
        if not self.auth_token:
            self.log_test("GET /api/auth/me", False, "No auth token available")
            return
            
        try:
            headers = {"Authorization": f"Bearer {self.auth_token}"}
            response = self.session.get(f"{BASE_URL}/auth/me", headers=headers)
            
            if response.status_code == 200:
                user = response.json()
                if 'name' in user and 'email' in user:
                    self.log_test("GET /api/auth/me", True, f"Current user: {user['name']} ({user['email']})")
                else:
                    self.log_test("GET /api/auth/me", False, "Missing user fields", user)
            else:
                self.log_test("GET /api/auth/me", False, f"Status: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("GET /api/auth/me", False, f"Exception: {str(e)}")
    
    def test_create_car_listing(self):
        """Test POST /api/cars - Create new car listing (authenticated)"""
        if not self.auth_token:
            self.log_test("POST /api/cars", False, "No auth token available")
            return
            
        try:
            headers = {"Authorization": f"Bearer {self.auth_token}"}
            response = self.session.post(f"{BASE_URL}/cars", json=TEST_CAR_DATA, headers=headers)
            
            if response.status_code == 200:
                car = response.json()
                if '_id' in car and car['brand'] == TEST_CAR_DATA['brand']:
                    self.test_car_id = car['_id']
                    self.log_test("POST /api/cars", True, f"Car created: {car['brand']} {car['model']} (ID: {self.test_car_id})")
                else:
                    self.log_test("POST /api/cars", False, "Invalid car data returned", car)
            else:
                self.log_test("POST /api/cars", False, f"Status: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("POST /api/cars", False, f"Exception: {str(e)}")
    
    def test_get_single_car(self):
        """Test GET /api/cars/{id} - Get single car details"""
        if not self.test_car_id:
            self.log_test("GET /api/cars/{id}", False, "No test car ID available")
            return
            
        try:
            response = self.session.get(f"{BASE_URL}/cars/{self.test_car_id}")
            
            if response.status_code == 200:
                car = response.json()
                if car['_id'] == self.test_car_id:
                    self.log_test("GET /api/cars/{id}", True, f"Retrieved car: {car['brand']} {car['model']}")
                else:
                    self.log_test("GET /api/cars/{id}", False, "Car ID mismatch", car)
            else:
                self.log_test("GET /api/cars/{id}", False, f"Status: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("GET /api/cars/{id}", False, f"Exception: {str(e)}")
    
    def test_update_car_listing(self):
        """Test PUT /api/cars/{id} - Update car (authenticated, owner only)"""
        if not self.auth_token or not self.test_car_id:
            self.log_test("PUT /api/cars/{id}", False, "No auth token or car ID available")
            return
            
        try:
            headers = {"Authorization": f"Bearer {self.auth_token}"}
            update_data = {**TEST_CAR_DATA, "price": 575000, "description": "Updated description - price reduced!"}
            response = self.session.put(f"{BASE_URL}/cars/{self.test_car_id}", json=update_data, headers=headers)
            
            if response.status_code == 200:
                car = response.json()
                if car['price'] == 575000:
                    self.log_test("PUT /api/cars/{id}", True, f"Car updated: Price changed to ₹{car['price']}")
                else:
                    self.log_test("PUT /api/cars/{id}", False, "Price not updated correctly", car)
            else:
                self.log_test("PUT /api/cars/{id}", False, f"Status: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("PUT /api/cars/{id}", False, f"Exception: {str(e)}")
    
    def test_delete_car_listing(self):
        """Test DELETE /api/cars/{id} - Delete car (authenticated, owner only)"""
        if not self.auth_token or not self.test_car_id:
            self.log_test("DELETE /api/cars/{id}", False, "No auth token or car ID available")
            return
            
        try:
            headers = {"Authorization": f"Bearer {self.auth_token}"}
            response = self.session.delete(f"{BASE_URL}/cars/{self.test_car_id}", headers=headers)
            
            if response.status_code == 200:
                data = response.json()
                if 'message' in data and 'deleted' in data['message']:
                    self.log_test("DELETE /api/cars/{id}", True, "Car deleted successfully")
                else:
                    self.log_test("DELETE /api/cars/{id}", False, "Unexpected response", data)
            else:
                self.log_test("DELETE /api/cars/{id}", False, f"Status: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("DELETE /api/cars/{id}", False, f"Exception: {str(e)}")
    
    def test_unauthorized_access(self):
        """Test unauthorized access to protected endpoints"""
        try:
            # Test creating car without auth
            response = self.session.post(f"{BASE_URL}/cars", json=TEST_CAR_DATA)
            if response.status_code == 401:
                self.log_test("Unauthorized car creation", True, "Correctly rejected unauthorized request")
            else:
                self.log_test("Unauthorized car creation", False, f"Expected 401, got {response.status_code}")
            
            # Test getting current user without auth
            response = self.session.get(f"{BASE_URL}/auth/me")
            if response.status_code == 401:
                self.log_test("Unauthorized user access", True, "Correctly rejected unauthorized request")
            else:
                self.log_test("Unauthorized user access", False, f"Expected 401, got {response.status_code}")
                
        except Exception as e:
            self.log_test("Unauthorized access tests", False, f"Exception: {str(e)}")
    
    def test_car_filtering(self):
        """Test car filtering functionality"""
        try:
            # Test brand filter
            response = self.session.get(f"{BASE_URL}/cars?brand=Maruti")
            if response.status_code == 200:
                cars = response.json()
                if cars and all(car['brand'] == 'Maruti' for car in cars):
                    self.log_test("Car filtering by brand", True, f"Found {len(cars)} Maruti cars")
                else:
                    self.log_test("Car filtering by brand", False, "Filter not working correctly")
            else:
                self.log_test("Car filtering by brand", False, f"Status: {response.status_code}")
            
            # Test price range filter
            response = self.session.get(f"{BASE_URL}/cars?minPrice=500000&maxPrice=1000000")
            if response.status_code == 200:
                cars = response.json()
                if cars and all(500000 <= car['price'] <= 1000000 for car in cars):
                    self.log_test("Car filtering by price range", True, f"Found {len(cars)} cars in price range")
                else:
                    self.log_test("Car filtering by price range", False, "Price filter not working correctly")
            else:
                self.log_test("Car filtering by price range", False, f"Status: {response.status_code}")
                
        except Exception as e:
            self.log_test("Car filtering tests", False, f"Exception: {str(e)}")
    
    def run_all_tests(self):
        """Run all API tests in sequence"""
        print("🚗 Starting Kunzite Motors Backend API Tests")
        print("=" * 60)
        print()
        
        # Test public endpoints first
        self.test_get_all_cars()
        self.test_get_filters()
        self.test_car_filtering()
        
        # Test authentication
        self.test_user_registration()
        self.test_user_login()
        self.test_get_current_user()
        
        # Test car CRUD operations
        self.test_create_car_listing()
        self.test_get_single_car()
        self.test_update_car_listing()
        self.test_delete_car_listing()
        
        # Test security
        self.test_unauthorized_access()
        
        # Print summary
        print("=" * 60)
        print("🏁 TEST SUMMARY")
        print("=" * 60)
        print(f"✅ Passed: {self.results['passed']}")
        print(f"❌ Failed: {self.results['failed']}")
        print(f"📊 Total: {len(self.results['tests'])}")
        
        if self.results['failed'] > 0:
            print("\n❌ FAILED TESTS:")
            for test in self.results['tests']:
                if not test['passed']:
                    print(f"   • {test['name']}: {test['message']}")
        
        success_rate = (self.results['passed'] / len(self.results['tests'])) * 100
        print(f"\n🎯 Success Rate: {success_rate:.1f}%")
        
        return self.results['failed'] == 0

if __name__ == "__main__":
    tester = KunziteMotorsAPITester()
    success = tester.run_all_tests()
    
    if success:
        print("\n🎉 All tests passed! Kunzite Motors API is working correctly.")
    else:
        print("\n⚠️  Some tests failed. Please check the issues above.")