Hello here in this Coding Task i have created a React Prohject using "npm vite@latest, and used React with Javascript. Here inside it i have configured React Redux which was is as per the task

Steps and work in this Project/Task:-
1. Created react project
2. Integrated Redux for the project as per the task
3. Cretaed a global store to handle the flow
4. After creating the store i have created a folder name 'feature' which includes all the things needed to complete the task.
5. Inside the feature folder i have one auth folder - with authSlice.jsx file to handle login functionality.
6. I have created Slice fucntion and all in authSlice file to make login work.
7. Another file in feature folder is ProductSlice.jsx file which handles the most important and crucial logic that is API call , here as per task rule i dont have to call API directly in ProductList page/Component so which i have called it here in ProductSlice page.
8. After all this i hace called the API here and stored the api datta in store and used in product component as per needed.
9. After this all redux work is till here is over, now the main part is Login Component and Product List Page.
10. Here in Login compo, i have authSlice which we created to handle login fucntionality here we have stored a JWT token in localstorage with name 'token' after successfull login
11. Here the Login credentials are "Username:- emilys and Password:- emilyspass" . 
12. After successfully login i have integrated msg showing rule asked in task, for which i have used React Toast to show Success and Error messages.
13. So if user login with correct credentials he/she will redirect to  Product List page and can see the Product API data in a Proper Tabuler format.
14. Here to design and make UI good looking i have tried to use modern design tools that is Tailwind SS but due to some resons i fails and due to time complexity i have used "Plain CSS" for components there in project.

Thankyou.