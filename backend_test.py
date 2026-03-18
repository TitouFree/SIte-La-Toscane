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