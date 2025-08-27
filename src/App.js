import { Provider, useDispatch, useSelector } from "react-redux";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "./App.css";

const authSlice = createSlice({
  name: "auth",
  initialState: { isLoggedIn: false },
  reducers: {
    login: (s) => { s.isLoggedIn = true; },
    logout: (s) => { s.isLoggedIn = false; }
  }
});

const { login, logout } = authSlice.actions;
const store = configureStore({ reducer: { auth: authSlice.reducer } });

function Dashboard() {
  const data = [
    { day: "Mon", users: 100 },
    { day: "Tue", users: 200 },
    { day: "Wed", users: 150 },
    { day: "Thu", users: 300 },
    { day: "Fri", users: 250 }
  ];
  return (
    <div className="dashboard-card">
      <div className="chart-title">User Growth This Week</div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <Line type="monotone" dataKey="users" stroke="#2563eb" strokeWidth={3} />
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="5 5" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function App() {
  const auth = useSelector((s) => s.auth.isLoggedIn);
  const dispatch = useDispatch();

  return (
    <div className="main">
      <div className="header">
        <h1>HED Dashboard</h1>
        {auth ? (
          <button onClick={() => dispatch(logout())}>Logout</button>
        ) : (
          <button onClick={() => dispatch(login())}>Login</button>
        )}
      </div>

      {auth && <Dashboard />}
    </div>
  );
}

function Layout() {
  return (
    <div style={{ display: "flex", width: "100%" }}>
      <div className="sidebar">
        <h2>Menu</h2>
        <button>Overview</button>
        <button>Reports</button>
        <button>Settings</button>
      </div>
      <App />
    </div>
  );
}

export default function Root() {
  return (
    <Provider store={store}>
      <Layout />
    </Provider>
  );
}
