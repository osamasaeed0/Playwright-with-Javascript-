import { test, expect } from '@playwright/test';
// import users from "../tests-examples/test-data/users.json" assert { type: "json" };




test('Verifying multiple records returned against stored staic response', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users?page=2');
  // Parse the respone body into JS object with acces to the actual data within the response body
  const responseBody = await response.json()
  // Checking the status of the data recieved
  
  expect(response.status()).toBe(200);
  // expect(responseBody.page).toEqual(users);
  console.log(responseBody);



})

test('Test data for single use line by line',async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users/2');
  const responseBody = await response.json();
  expect(response.status()).toBe(200);
  expect(responseBody.data.id).toEqual(2);
  expect(responseBody.data.email).toEqual('janet.weaver@reqres.in')
  expect(responseBody.data.first_name).toEqual('Janet');
  expect(responseBody.data.last_name).toEqual('Weaver');
  expect(responseBody.data.avatar).toEqual('https://reqres.in/img/faces/2-image.jpg');
  console.log(responseBody);
})
// Test for Post request 
test.only('Verify the post requst', async ({ request }) => { 

  const newUSer = {
    name: 'Usman urfe bacha',
    job: 'DA tool Islamia town don de'
  }
  const response = await request.post('https://reqres.in/api/users', {
    data: newUSer
    }

  );
  const responseBody = await response.json();
  // expect(response.status()).toBe(201);
  console.log(responseBody);

  expect(responseBody.name).toBe(newUSer.name);
  expect(responseBody.job).toBe (newUSer.job);
  
}) 
// Do Put request and save the response


test('Verify the put request', async ({ request }) => { 

  const updatedUser = {
    email: 'Usman urfe bacha',
    first_name: 'DA tool Islamia town don de'
  }
  const response = await request.put('https://reqres.in/api/users/2', {

    data: updatedUser
    }

  );
  const responseBody = await response.json();
  // expect(response.status()).toBe(200);
  console.log(responseBody);

  expect(responseBody.name).toBe(updatedUser.email);
  expect(responseBody.job).toBe (updatedUser.first_name);
})

// Do delete request and save the response
 
test('Verify the delete request', async ({ request }) => {  
  const response = await request.delete('https://reqres.in/api/users/2');
  // const responseBody = await response.json();
  expect(response.status()).toBe(204);
  // console.log(responseBody);
})







