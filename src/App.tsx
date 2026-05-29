/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PageId } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

// Import newly created modular views
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ServicesView from './components/ServicesView';
import ProcessView from './components/ProcessView';
import LeadSocialView from './components/LeadSocialView';
import BlogView from './components/BlogView';
import ContactsView from './components/ContactsView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  const renderCurrentView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView onPageChange={setCurrentPage} />;
      case 'about':
        return <AboutView onPageChange={setCurrentPage} />;
      case 'services':
        return <ServicesView onPageChange={setCurrentPage} />;
      case 'process':
        return <ProcessView onPageChange={setCurrentPage} />;
      case 'lead-social':
        return <LeadSocialView onPageChange={setCurrentPage} />;
      case 'blog':
        return <BlogView onPageChange={setCurrentPage} />;
      case 'contacts':
        return <ContactsView />;
      default:
        return <HomeView onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f9f9f9] text-[#1b1b1b]" id="parent-app">
      {/* Persistent Multi-Page Header navigation */}
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />

      {/* Main Container spacing wrapper accommodating the fixed header layout offset */}
      <main className="flex-grow pt-28 pb-16 relative">
        <div className="w-full">
          {renderCurrentView()}
        </div>
      </main>

      {/* Persistent Smart AI ChatBot Assistant */}
      <ChatWidget />

      {/* Multi-Page Footer */}
      <Footer onPageChange={setCurrentPage} />
    </div>
  );
}
