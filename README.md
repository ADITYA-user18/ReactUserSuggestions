🧩 Live User Search with Dropdown Suggestions

This is a simple React application that fetches user data from an API (https://dummyjson.com/users) and displays real-time search suggestions as you type in the input box.
It demonstrates controlled inputs, data fetching, and dynamic filtering with dropdown UI.

🚀 Features

🔍 Live search — shows matching names as you type

🧠 Real-time filtering using JavaScript’s includes()

📡 Data fetched from public API (dummyjson.com/users)

🪄 Dropdown suggestions that update automatically

🖱️ Clickable suggestions to auto-fill the input

📋 Console logs for debugging (filtered data + all users)

🧠 Tech Stack

React.js (useState, useEffect)

Fetch API for data retrieval

Vanilla CSS for styling

JavaScript (ES6)

📂 Folder Structure
📦 your-project-name
├── 📁 src
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
├── README.md
└── ...

⚙️ Installation & Setup

Clone this repository

git clone https://github.com/yourusername/live-user-suggestions.git


Navigate to the folder

cd live-user-suggestions


Install dependencies

npm install


Run the project

npm start


Open your browser at 👉 http://localhost:3000

🧾 Code Overview
App.js Key Sections

useEffect() — Fetches all users from API on load

InputHandler() — Filters names as user types

FilteredData — Stores currently matching results

DropDown — Controls whether suggestion box appears

handleSelect() — Fills the input when suggestion clicked

💡 Example

Type “jo” → Suggestions might include:

John
Jonathan
Joseph
Jordan


Console will log:

✅ All Users Loaded: [ 'John', 'Michael', 'Sophia', ... ]
🔍 Filtered Data: [ 'John', 'Jonathan', 'Joseph', 'Jordan' ]

🧰 API Used

Endpoint:

https://dummyjson.com/users


Response Example:

{
  "users": [
    {
      "id": 1,
      "firstName": "Terry",
      "lastName": "Medhurst"
    },
    ...
  ]
}

🎨 UI Behavior
Action	Result
Type more than 1 character	Shows dropdown with matching names
Click on a name	Fills input with that name and hides dropdown
Clear input	Dropdown disappears
Check console	See fetched and filtered data logs
