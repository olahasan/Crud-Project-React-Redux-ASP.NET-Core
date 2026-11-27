# CRUD Application – React, Redux & ASP.NET Core

A Full-Stack CRUD (Create, Read, Update, Delete) application built using React, Redux, and ASP.NET Core Web API.

## 🚀 Technologies Used

### Frontend
- React
- Redux
- React Router
- JavaScript
- HTML & CSS

### Backend
- ASP.NET Core Web API
- C#
- SQL Server

### Additional Tools
- JSON Server

## 📁 Project Structure

```text
Crud-Kimz-Project-react-C#
│
├── React-Frontend/
│   └── React application
│
├── ASP.NET-Core-Backend/
│   ├── ASP.NET Core Web API
│   └── CrudApp_Kimz.bak
│
├── JSON-Server-Old/
│   └── JSON Server project
│
└── README.md
```

## ✨ Features

- Create new posts.
- Display and retrieve posts.
- Update existing posts.
- Delete posts.
- Manage application state using Redux.
- Navigate between pages using React Router.
- Connect the backend API to SQL Server.

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/olahasan/Crud-Project-React-Redux-ASP.NET-Core.git
```

### 2. Database Setup

The SQL Server database backup is included in:

`ASP.NET-Core-Backend/CrudApp_Kimz.bak`

To restore the database:

1. Open SQL Server Management Studio (SSMS).
2. Connect to your SQL Server instance.
3. Right-click **Databases** and select **Restore Database**.
4. Select **Device** and browse to `CrudApp_Kimz.bak`.
5. Complete the restore process.

### 3. Configure the Backend

Open the backend project and check the connection string in `appsettings.json`.

Update it according to your SQL Server instance:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=.;Database=CrudApp_Kimz;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

Make sure the connection string matches the configuration used by the application.

### 4. Run the Backend

Open the ASP.NET Core Backend project and run:

```bash
dotnet restore
dotnet run
```

### 5. Run the Frontend

Open a terminal inside the `React-Frontend` folder:

```bash
npm install
npm start
```

The React application will start locally.

## 🗄️ Database

The project uses Microsoft SQL Server.

A database backup (`CrudApp_Kimz.bak`) is included to make database restoration easier.


## Screenshot 
![CRUD App Screenshot](./CRUD-APP-Screenshot.jpg)


## 👩‍💻 Author

**Ola Hassan**

GitHub: [olahasan](https://github.com/olahasan)
