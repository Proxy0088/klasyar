import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import './css/style.css';
import './charts/ChartjsConfig';

import Dashboard from './pages/Dashboard';
import Classes from './pages/Classes';
import Board from './pages/Board';
import Generator from './pages/Generator';
import Market from './pages/Market';
import Login from './pages/Login';
import StudentAIChat from './pages/student/StudentAIChat';
import StudentClassGroup from './pages/student/StudentClassGroup';
import StudentTeachersQA from './pages/student/StudentTeachersQA';
import StudentPlanner from './pages/student/StudentPlanner';
import Header from './partials/Header';

function resolveTeacherTab(pathname, windowPath) {
  if (pathname.includes('class') || windowPath.endsWith('class.html') || windowPath.endsWith('classes.html')) return 'classes';
  if (pathname.includes('board') || windowPath.endsWith('board.html')) return 'board';
  if (pathname.includes('generator') || windowPath.endsWith('generator.html')) return 'generator';
  if (pathname.includes('market') || windowPath.endsWith('market.html')) return 'market';
  return 'dashboard';
}

function resolveStudentTab(pathname) {
  if (pathname.includes('/student/classes')) return 'classes';
  if (pathname.includes('/student/qa')) return 'qa';
  if (pathname.includes('/student/planner')) return 'planner';
  return 'ai';
}

function TeacherView({ activeTab }) {
  switch (activeTab) {
    case 'classes':
      return <Classes />;
    case 'board':
      return <Board />;
    case 'generator':
      return <Generator />;
    case 'market':
      return <Market />;
    default:
      return <Dashboard />;
  }
}

function StudentView({ activeTab }) {
  switch (activeTab) {
    case 'classes':
      return <StudentClassGroup />;
    case 'qa':
      return <StudentTeachersQA />;
    case 'planner':
      return <StudentPlanner />;
    default:
      return <StudentAIChat />;
  }
}

function App() {
  const location = useLocation();
  const path = window.location.pathname;

  const isLogin =
    location.pathname === '/login' ||
    location.pathname === '/login.html' ||
    (path.endsWith('login.html') && location.pathname === '/');
  const isStudent = location.pathname.startsWith('/student');

  const [teacherTab, setTeacherTab] = useState(() => resolveTeacherTab(location.pathname, path));
  const [studentTab, setStudentTab] = useState(() => resolveStudentTab(location.pathname));

  useEffect(() => {
    if (isStudent) {
      setStudentTab(resolveStudentTab(location.pathname));
    } else if (!isLogin) {
      setTeacherTab(resolveTeacherTab(location.pathname, path));
    }
  }, [location.pathname, isStudent, isLogin, path]);

  useEffect(() => {
    document.querySelector('html').style.scrollBehavior = 'auto';
    window.scroll({ top: 0 });
    document.querySelector('html').style.scrollBehavior = '';
  }, [location.pathname, teacherTab, studentTab]);

  const activeTab = isStudent ? studentTab : teacherTab;
  const isAIChat = isStudent && studentTab === 'ai';

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      {!isLogin && (
        <Header
          mode={isStudent ? 'student' : 'teacher'}
          activeTab={activeTab}
          onTabChange={(nextTab) => {
            if (isStudent) setStudentTab(nextTab);
            else setTeacherTab(nextTab);
          }}
        />
      )}
      <div
        key={isLogin ? location.pathname : isStudent ? `student-${studentTab}` : `teacher-${teacherTab}`}
        className={`t-page-enter flex-1 flex flex-col ${!isLogin && !isAIChat ? 'pt-20' : ''}`}
      >
        <Routes location={location}>
          <Route path="/login" element={<Login />} />
          <Route path="/login.html" element={<Login />} />

          {/* Student Dashboard (single-URL state tabs) */}
          <Route path="/student/*" element={<StudentView activeTab={studentTab} />} />

          {/* Teacher Dashboard (single-URL state tabs) */}
          <Route path="*" element={<TeacherView activeTab={teacherTab} />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
