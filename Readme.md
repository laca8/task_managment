\# 📋 Task Manager App



A simple and intuitive Task Manager application built with React Native, TypeScript, and Expo. This app allows users to efficiently manage their daily tasks with a clean and modern interface.



\## ✨ Features



\- ✅ \*\*Add Tasks\*\*: Create new tasks with descriptions

\- ✅ \*\*Mark as Complete\*\*: Toggle task completion status with visual feedback

\- ✅ \*\*Delete Tasks\*\*: Remove tasks with confirmation dialog

\- ✅ \*\*Task Statistics\*\*: View real-time statistics (total, completed, pending)

\- ✅ \*\*Beautiful UI\*\*: Clean, modern, and RTL-supported interface

\- ✅ \*\*Responsive Design\*\*: Works seamlessly on different screen sizes

\- ✅ \*\*Empty State\*\*: Friendly message when no tasks exist

\- ✅ \*\*Validation\*\*: Input validation with helpful error messages



\## 📱 Screenshots



The app features:

\- A clean header with app title

\- Statistics dashboard showing task counts

\- Input field with add button

\- Task list with checkboxes and delete buttons

\- Visual distinction between completed and incomplete tasks



\## 🚀 Getting Started



\### Prerequisites



\- Node.js (version 14 or higher)

\- npm or yarn

\- Expo CLI (will be installed automatically)



\### Installation



1\. \*\*Clone the repository\*\*

&nbsp;  ```bash

&nbsp;  git clone https://github.com/laca8/task-manager-react-native.git

&nbsp;  cd task-manager-app

&nbsp;  ```



2\. \*\*Install dependencies\*\*

&nbsp;  ```bash

&nbsp;  npm install

&nbsp;  # or

&nbsp;  yarn install

&nbsp;  ```



3\. \*\*Start the development server\*\*

&nbsp;  ```bash

&nbsp;  npm start

&nbsp;  # or

&nbsp;  yarn start

&nbsp;  # or

&nbsp;  npx expo start

&nbsp;  ```



4\. \*\*Run on your device/simulator\*\*

&nbsp;  - \*\*iOS\*\*: Press `i` in the terminal or scan QR code with Camera app

&nbsp;  - \*\*Android\*\*: Press `a` in the terminal or scan QR code with Expo Go app

&nbsp;  - \*\*Web\*\*: Press `w` in the terminal



\### Using Expo Go



1\. Install Expo Go app on your mobile device:

&nbsp;  - \[iOS App Store](https://apps.apple.com/app/expo-go/id982107779)

&nbsp;  - \[Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)



2\. Scan the QR code shown in the terminal after running `npm start`



\## 📂 Project Structure



```

task-manager-app/

├── components/

│   ├── TaskForm.tsx      # Input component for adding tasks

│   ├── TaskItem.tsx       # Individual task item component

│   └── TaskList.tsx       # List component displaying all tasks

├── types/

│   └── task.ts            # TypeScript type definitions

├── App.tsx                # Main application component

├── app.json               # Expo configuration

├── package.json           # Project dependencies

├── tsconfig.json          # TypeScript configuration

└── README.md              # This file

```



\## 🛠️ Built With



\### Core Technologies

\- \*\*React Native\*\* (0.73.0) - Mobile framework

\- \*\*TypeScript\*\* (^5.1.3) - Type-safe JavaScript

\- \*\*Expo\*\* (~50.0.0) - Development platform



\### Key Libraries

\- \*\*expo-status-bar\*\* (~1.11.1) - Status bar management

\- \*\*React\*\* (18.2.0) - UI library



\### No External State Management

This project uses React's built-in `useState` hook for state management as per requirements. No Redux, MobX, or Context API is used.



\## 💡 How to Use



1\. \*\*Add a Task\*\*

&nbsp;  - Type your task description in the input field

&nbsp;  - Press the "+" button or hit Enter

&nbsp;  - Task appears at the top of the list



2\. \*\*Complete a Task\*\*

&nbsp;  - Tap on the checkbox or anywhere on the task

&nbsp;  - Task text gets strikethrough and grayed out

&nbsp;  - Statistics update automatically



3\. \*\*Delete a Task\*\*

&nbsp;  - Tap the delete button (🗑️) on any task

&nbsp;  - Confirm deletion in the dialog

&nbsp;  - Task is removed from the list



\## 🎨 Design Choices



\### RTL Support

The app is designed with Right-to-Left (RTL) support for Arabic text, making it intuitive for Arabic speakers.



\### Visual Feedback

\- Completed tasks: Strikethrough text, reduced opacity, green checkmark

\- Buttons: Active opacity on press for tactile feedback

\- Shadows and elevation for depth perception



\### Validation

\- Empty tasks are not allowed

\- Minimum 3 characters required

\- Maximum 200 characters to prevent overflow



\### User Experience

\- Tasks sorted with newest first

\- Confirmation dialog before deletion

\- Auto-clear input after adding task

\- Keyboard-aware input handling



\## 🔧 Configuration



\### Modifying Colors

Edit the StyleSheet in each component file to change colors:

\- Primary color: `#4CAF50` (green)

\- Background: `#f5f5f5` (light gray)

\- Cards: `#fff` (white)



\### Changing Language

To switch to English or another language:

1\. Update all Arabic text strings in components

2\. Change `textAlign: 'right'` to `textAlign: 'left'`

3\. Adjust flexDirection if needed



\## 📝 State Management Explanation



The app uses \*\*local component state\*\* managed by React's `useState` hook:



```typescript

// In App.tsx

const \[tasks, setTasks] = useState<Task\[]>(\[]);



// Task structure

interface Task {

&nbsp; id: string;

&nbsp; description: string;

&nbsp; completed: boolean;

&nbsp; createdAt: Date;

}

```



\### Key Operations:

\- \*\*Add\*\*: `setTasks(\[newTask, ...tasks])`

\- \*\*Toggle\*\*: `setTasks(tasks.map(task => task.id === id ? {...task, completed: !task.completed} : task))`

\- \*\*Delete\*\*: `setTasks(tasks.filter(task => task.id !== id))`



\## 🧪 Testing



While automated tests are not included, the app has been manually tested for:

\- ✅ Adding tasks with various input lengths

\- ✅ Completing and uncompleting tasks

\- ✅ Deleting tasks with confirmation

\- ✅ Empty state display

\- ✅ Input validation

\- ✅ Statistics accuracy



\## 📦 Building for Production



\### Android APK

```bash

eas build -p android --profile preview

```



\### iOS IPA

```bash

eas build -p ios --profile preview

```



Note: Requires Expo EAS account. See \[Expo documentation](https://docs.expo.dev/build/setup/) for setup.



\##

