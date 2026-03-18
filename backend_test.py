#!/usr/bin/env python3
"""
Backend API Testing for La Toscane Restaurant Website
Tests all API endpoints and validates responses
"""

import requests
import sys
import json
from datetime import datetime

class LaToscaneAPITester:
    def __init__(self, base_url="https://saveurs-tarn-1.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.results = []

    def log_result(self, test_name, success, message, response_data=None):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "timestamp": datetime.now().isoformat()
        }
        if response_data:
            result["response_data"] = response_data
        
        self.results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {test_name}: {message}")

    def run_test(self, test_name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        try:
            print(f"\n🔍 Testing {test_name}...")
            print(f"   URL: {url}")
            
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            if success:
                try:
                    response_json = response.json()
                    self.log_result(test_name, True, f"Status: {response.status_code}", response_json)
                    return True, response_json
                except:
                    self.log_result(test_name, True, f"Status: {response.status_code} (no JSON response)", response.text)
                    return True, response.text
            else:
                self.log_result(test_name, False, f"Expected {expected_status}, got {response.status_code}. Response: {response.text[:200]}")
                return False, None

        except Exception as e:
            self.log_result(test_name, False, f"Request failed: {str(e)}")
            return False, None

    def test_health_endpoints(self):
        """Test health and status endpoints"""
        print("\n" + "="*50)
        print("TESTING HEALTH ENDPOINTS")
        print("="*50)
        
        # Test API root
        self.run_test("API Root", "GET", "", 200)
        
        # Test health check
        self.run_test("Health Check", "GET", "health", 200)

    def test_status_endpoints(self):
        """Test status check endpoints"""
        print("\n" + "="*50)
        print("TESTING STATUS ENDPOINTS")
        print("="*50)
        
        # Create status check
        test_data = {
            "client_name": f"test_client_{datetime.now().strftime('%H%M%S')}"
        }
        
        success, response = self.run_test("Create Status Check", "POST", "status", 200, test_data)
        
        # Get all status checks
        self.run_test("Get Status Checks", "GET", "status", 200)
        
        return success

    def test_contact_endpoints(self):
        """Test contact form endpoints"""
        print("\n" + "="*50)
        print("TESTING CONTACT ENDPOINTS")
        print("="*50)
        
        # Test contact form submission
        test_contact = {
            "name": "Jean Testeur",
            "email": "jean.testeur@example.com",
            "phone": "06 12 34 56 78",
            "message": "Test de réservation pour 4 personnes vendredi soir. Merci !"
        }
        
        success, response = self.run_test("Submit Contact Form", "POST", "contact", 200, test_contact)
        
        contact_id = None
        if success and response:
            contact_id = response.get('id')
            print(f"   Created contact with ID: {contact_id}")
        
        # Get all contact messages
        success_get, messages = self.run_test("Get Contact Messages", "GET", "contact", 200)
        
        if success_get and messages:
            print(f"   Retrieved {len(messages)} contact messages")
        
        # Test marking message as read (if we have a contact ID)
        if contact_id:
            self.run_test("Mark Message as Read", "PATCH", f"contact/{contact_id}/read", 200)
        
        # Test deleting message (if we have a contact ID)
        if contact_id:
            self.run_test("Delete Contact Message", "DELETE", f"contact/{contact_id}", 200)
        
        return success

    def test_contact_form_validation(self):
        """Test contact form validation"""
        print("\n" + "="*50)
        print("TESTING CONTACT FORM VALIDATION")
        print("="*50)
        
        # Test empty name
        invalid_contact1 = {
            "name": "",
            "email": "test@example.com",
            "message": "Test message"
        }
        self.run_test("Invalid Contact (Empty Name)", "POST", "contact", 422, invalid_contact1)
        
        # Test invalid email
        invalid_contact2 = {
            "name": "Test User",
            "email": "invalid-email",
            "message": "Test message"
        }
        self.run_test("Invalid Contact (Bad Email)", "POST", "contact", 422, invalid_contact2)
        
        # Test empty message
        invalid_contact3 = {
            "name": "Test User",
            "email": "test@example.com",
            "message": ""
        }
        self.run_test("Invalid Contact (Empty Message)", "POST", "contact", 422, invalid_contact3)

    def test_reservation_endpoints(self):
        """Test reservation endpoints"""
        print("\n" + "="*50)
        print("TESTING RESERVATION ENDPOINTS")
        print("="*50)
        
        # Test reservation submission
        test_reservation = {
            "name": "Marie Dupont",
            "email": "marie.dupont@example.com",
            "phone": "06 12 34 56 78",
            "guests": 4,
            "date": "2025-01-15",
            "time": "19:30",
            "message": "Réservation pour un anniversaire. Merci !"
        }
        
        success, response = self.run_test("Submit Reservation", "POST", "reservations", 200, test_reservation)
        
        reservation_id = None
        if success and response:
            reservation_id = response.get('id')
            print(f"   Created reservation with ID: {reservation_id}")
            
            # Verify reservation fields
            if response.get('name') == test_reservation['name'] and response.get('guests') == test_reservation['guests']:
                self.log_result("Verify Reservation Data", True, "Reservation data matches input")
            else:
                self.log_result("Verify Reservation Data", False, "Reservation data mismatch")
        
        # Get all reservations
        success_get, reservations = self.run_test("Get Reservations", "GET", "reservations", 200)
        
        if success_get and reservations:
            print(f"   Retrieved {len(reservations)} reservations")
            if reservations and reservation_id:
                found_reservation = next((r for r in reservations if r['id'] == reservation_id), None)
                if found_reservation:
                    self.log_result("Find Created Reservation", True, "Reservation found in list")
                else:
                    self.log_result("Find Created Reservation", False, "Reservation not found in list")
        
        # Test updating reservation status
        if reservation_id:
            success_update = self.run_test("Update Reservation Status", "PATCH", f"reservations/{reservation_id}/status?status=confirmed", 200)
            if success_update:
                # Verify status was updated
                success_verify, updated_reservations = self.run_test("Get Updated Reservations", "GET", "reservations", 200)
                if success_verify and updated_reservations:
                    updated_reservation = next((r for r in updated_reservations if r['id'] == reservation_id), None)
                    if updated_reservation and updated_reservation.get('status') == 'confirmed':
                        self.log_result("Verify Status Update", True, "Reservation status updated to confirmed")
                    else:
                        self.log_result("Verify Status Update", False, "Reservation status not updated")
            
            # Test cancelling reservation
            self.run_test("Cancel Reservation", "PATCH", f"reservations/{reservation_id}/status?status=cancelled", 200)
        
        return success

    def test_reservation_validation(self):
        """Test reservation form validation"""
        print("\n" + "="*50)
        print("TESTING RESERVATION VALIDATION")
        print("="*50)
        
        # Test empty name
        invalid_reservation1 = {
            "name": "",
            "email": "test@example.com",
            "phone": "06 12 34 56 78",
            "guests": 2,
            "date": "2025-01-15",
            "time": "19:30"
        }
        self.run_test("Invalid Reservation (Empty Name)", "POST", "reservations", 422, invalid_reservation1)
        
        # Test invalid email
        invalid_reservation2 = {
            "name": "Test User",
            "email": "invalid-email",
            "phone": "06 12 34 56 78",
            "guests": 2,
            "date": "2025-01-15",
            "time": "19:30"
        }
        self.run_test("Invalid Reservation (Bad Email)", "POST", "reservations", 422, invalid_reservation2)
        
        # Test invalid guests count
        invalid_reservation3 = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "06 12 34 56 78",
            "guests": 0,
            "date": "2025-01-15",
            "time": "19:30"
        }
        self.run_test("Invalid Reservation (0 Guests)", "POST", "reservations", 422, invalid_reservation3)
        
        # Test missing required fields
        invalid_reservation4 = {
            "name": "Test User",
            "email": "test@example.com"
            # Missing phone, guests, date, time
        }
        self.run_test("Invalid Reservation (Missing Fields)", "POST", "reservations", 422, invalid_reservation4)

    def test_admin_endpoints(self):
        """Test admin authentication endpoints"""
        print("\n" + "="*50)
        print("TESTING ADMIN ENDPOINTS")
        print("="*50)
        
        # Test correct admin login
        correct_login = {
            "password": "LaToscaneAdmin2024"
        }
        success, response = self.run_test("Admin Login (Correct Password)", "POST", "admin/login", 200, correct_login)
        
        if success and response:
            if response.get('success') is True and response.get('token'):
                self.log_result("Verify Admin Login Success", True, "Login returned success=true with token")
            else:
                self.log_result("Verify Admin Login Success", False, "Login response missing success or token")
        
        # Test incorrect admin login
        incorrect_login = {
            "password": "WrongPassword123"
        }
        success, response = self.run_test("Admin Login (Wrong Password)", "POST", "admin/login", 200, incorrect_login)
        
        if success and response:
            if response.get('success') is False and not response.get('token'):
                self.log_result("Verify Admin Login Failure", True, "Login correctly rejected wrong password")
            else:
                self.log_result("Verify Admin Login Failure", False, "Login should have rejected wrong password")
        
        # Test admin verify endpoint
        success_verify = self.run_test("Admin Verify (Correct Password)", "POST", "admin/verify", 200, correct_login)
        if success_verify:
            success_verify_wrong = self.run_test("Admin Verify (Wrong Password)", "POST", "admin/verify", 200, incorrect_login)
        
        return success

    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting La Toscane Backend API Tests")
        print(f"   Base URL: {self.base_url}")
        print(f"   API URL: {self.api_url}")
        
        # Run test suites
        self.test_health_endpoints()
        self.test_status_endpoints() 
        self.test_contact_endpoints()
        self.test_contact_form_validation()
        
        # Test new reservation and admin functionality
        self.test_reservation_endpoints()
        self.test_reservation_validation()
        self.test_admin_endpoints()
        
        # Print summary
        print("\n" + "="*50)
        print("TEST SUMMARY")
        print("="*50)
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        # Show failed tests
        failed_tests = [r for r in self.results if not r["success"]]
        if failed_tests:
            print("\n❌ FAILED TESTS:")
            for test in failed_tests:
                print(f"   - {test['test']}: {test['message']}")
        else:
            print("\n✅ ALL TESTS PASSED!")
        
        return self.tests_passed == self.tests_run

def main():
    """Main test runner"""
    tester = LaToscaneAPITester()
    success = tester.run_all_tests()
    
    # Save results to file
    with open('/app/test_reports/backend_test_results.json', 'w') as f:
        json.dump({
            "timestamp": datetime.now().isoformat(),
            "total_tests": tester.tests_run,
            "passed_tests": tester.tests_passed,
            "failed_tests": tester.tests_run - tester.tests_passed,
            "success_rate": (tester.tests_passed/tester.tests_run*100) if tester.tests_run > 0 else 0,
            "results": tester.results
        }, f, indent=2)
    
    print(f"\n📊 Test results saved to /app/test_reports/backend_test_results.json")
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())