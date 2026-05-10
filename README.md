# TaskBoard Application

**Demo Link:** [https://fe-test-dao-minh-duc.vercel.app/](https://fe-test-dao-minh-duc.vercel.app/)

The TaskBoard project is a task management application featuring a modern, user-friendly interface built with React, TypeScript, and Vite.

## 🚀 Installation & Running

Environment Requirements: **Node.js** (v18+ recommended).

1. **Download or clone the project source code**
2. **Install dependencies:**
   Open your terminal in the project directory and run:
   ```bash
   npm install
   ```

3. **Run the project in Development mode:**
   ```bash
   npm run dev
   ```
   The application will be running at `http://localhost:5173` by default.

4. **Build the project for Production:**
   ```bash
   npm run build
   ```

## ✨ Implemented Features

The application provides a complete task management system with the following features:

### 1. Authentication
- Modern **Login** and **Register** interfaces with a split-screen design.
- Comprehensive form input validation.
- **Protected Routes** to prevent unauthorized access to the main application pages.

### 2. Dashboard
- Intuitive dashboard interface displaying key metrics (Statistic Cards).
- Project progress tracking using Progress charts (Total, Done, In Progress, Todo).
- A quick view of the 5 most recently created or updated tasks.

### 3. Task Management (CRUD)
- **Create and Update Tasks**: Convenient Modal form integrating full details such as title, description, priority, due date, and tags.
- **Delete Tasks**: Integrated Popconfirm to prevent accidental data loss.
- **Quick Status Change**: Update task statuses (Todo, In Progress, Done) directly from the list.

### 4. Search, Filter & Pagination
- Search tasks by title (Optimized with Debounce for better performance).
- Multi-criteria filtering: By status, priority, or due date range.
- Reset all filters with a single click.
- Table view with built-in pagination support.

### 5. User Experience & Interface (UX/UI)
- **Global Theme System**: The entire project uses a centralized color configuration (Theme Config), making it easy to maintain and change the app's visual style.
- **Notifications**: Uses `react-hot-toast` for elegant, non-intrusive success and error notifications.
- **Responsive Design**: Fully compatible across different screen sizes (Desktop, Tablet, Mobile) with a flexible, collapsible Sidebar.
- Modern iconography powered by **Iconify** and **Ant Design**.

## 🛠 Tech Stack
- **Core:** React, TypeScript, Vite.
- **UI Framework:** Ant Design.
- **State Management:** Redux Toolkit.
- **Routing:** React Router v6.
- **Styling:** CSS/LESS Modules, Vanilla CSS combined with custom Design Tokens.
- **Libraries:** react-hot-toast, dayjs, iconify.
