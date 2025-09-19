import React, { useState } from "react";
import { Table, Card, Button, Modal, Row, Col, Tag, Avatar, Space, Input } from 'antd';
import { UserOutlined, EyeOutlined, HeartOutlined, BookOutlined } from '@ant-design/icons';
import bioDataImage from '../assests/biodata_format_zety_us_4.jpg';

const Profiles = () => {
  // Sample data
  const [profiles] = useState([
    {
      id: 1,
      name: "Ahmed Khan",
      age: 28,
      gender: "Male",
      religion: "Islam",
      motherTongue: "Urdu",
      education: "B.Tech",
      profession: "Software Engineer",
      location: "Kadapa",
      height: "5'8\"",
      maritalStatus: "Never Married",
      income: "8-12 LPA",
      verified: true,
      images: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
      ],
      bioDataImage: bioDataImage,
    },
    {
      id: 2,
      name: "Fatima Sheikh",
      age: 25,
      gender: "Female",
      religion: "Islam",
      motherTongue: "Hindi",
      education: "MBA",
      profession: "Marketing Manager",
      location: "Mydukur",
      height: "5'4\"",
      maritalStatus: "Never Married",
      income: "6-10 LPA",
      verified: true,
      images: [
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400",
      ],
      bioDataImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600",
    },
    {
      id: 3,
      name: "Mohammad Ali",
      age: 32,
      gender: "Male",
      religion: "Islam",
      motherTongue: "Telugu",
      education: "M.Tech",
      profession: "Data Scientist",
      location: "Proddatur",
      height: "5'10\"",
      maritalStatus: "Divorced",
      income: "15-20 LPA",
      verified: true,
      images: [
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
      ],
      bioDataImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600",
    },
  ]);

  const [selectedProfile, setSelectedProfile] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [bioImageZoom, setBioImageZoom] = useState(1);
  const [bioImagePosition, setBioImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [userImageZoom, setUserImageZoom] = useState(1);
  const [userImagePosition, setUserImagePosition] = useState({ x: 0, y: 0 });
  const [isUserImageDragging, setIsUserImageDragging] = useState(false);
  const [userImageDragStart, setUserImageDragStart] = useState({ x: 0, y: 0 });

  const downloadImage = (imageUrl, filename) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns = [
    {
      title: 'Profile',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
        <div style={{ padding: 8 }}>
          <Input
            placeholder="Search name"
            value={selectedKeys[0] || ''}
            onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
            onPressEnter={() => confirm()}
            style={{ width: 188, marginBottom: 8, display: 'block' }}
          />
          <Space>
            <Button onClick={() => confirm()} size="small" style={{ width: 90 }}>Search</Button>
            <Button onClick={() => { setSelectedKeys([]); clearFilters(); confirm(); }} size="small" style={{ width: 90 }}>Reset</Button>
          </Space>
        </div>
      ),
      onFilter: (value, record) => record.name.toLowerCase().includes(value.toLowerCase()),
      render: (text, record) => (
        <Space>
          <Avatar size={40} icon={<UserOutlined />} />
          <div>
            <div style={{ fontWeight: 600 }}>
              {text}
              {record.verified && <Tag color="green" style={{ marginLeft: 8 }}>Verified</Tag>}
            </div>
            <div style={{ color: '#666', fontSize: '12px' }}>{record.motherTongue}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
      sorter: (a, b) => a.age - b.age,
      filters: [
        { text: '18-25', value: '18-25' },
        { text: '26-30', value: '26-30' },
        { text: '31-35', value: '31-35' },
        { text: '36-40', value: '36-40' },
      ],
      onFilter: (value, record) => {
        const [min, max] = value.split('-').map(Number);
        return record.age >= min && record.age <= max;
      },
      render: (age, record) => (
        <div>
          <div>{age} years, {record.height}</div>
          <div style={{ color: '#666', fontSize: '12px' }}>{record.maritalStatus}</div>
        </div>
      ),
    },
    {
      title: 'Education & Career',
      dataIndex: 'education',
      key: 'education',
      filters: [
        { text: 'B.Tech', value: 'B.Tech' },
        { text: 'MBA', value: 'MBA' },
        { text: 'M.Tech', value: 'M.Tech' },
      ],
      onFilter: (value, record) => record.education === value,
      render: (_, record) => (
        <div>
          <div>{record.education}</div>
          <div style={{ color: '#666', fontSize: '12px' }}>{record.profession}</div>
          <div style={{ color: '#666', fontSize: '12px' }}>{record.income}</div>
        </div>
      ),
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      filters: [
        { text: 'Mydukur', value: 'Mydukur' },
        { text: 'Kadapa', value: 'Kadapa' },
        { text: 'Rayachoti', value: 'Rayachoti' },
        { text: 'Proddatur', value: 'Proddatur' },
        { text: 'Rajampet', value: 'Rajampet' },
      ],
      onFilter: (value, record) => record.location === value,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button 
            type="primary" 
            icon={<EyeOutlined />} 
            size="small"
            onClick={() => {
              setSelectedProfile(record);
              setCurrentImageIndex(0);
              setUserImageZoom(1);
              setUserImagePosition({ x: 0, y: 0 });
              setBioImageZoom(1);
              setBioImagePosition({ x: 0, y: 0 });
            }}
          >
            View
          </Button>

        </Space>
      ),
    },
  ];

  return (
    <>
      <style>
        {`
          .ant-table-thead > tr > th {
            background: linear-gradient(135deg, #1a3d1f 0%, #2d5a32 100%) !important;
            color: white !important;
            font-weight: 600 !important;
            border-bottom: 2px solid #ffd700 !important;
          }
          .ant-table-tbody > tr:nth-child(even) {
            background-color: #f0f9f0 !important;
          }
          .ant-table-tbody > tr:nth-child(odd) {
            background-color: #ffffff !important;
          }
          .ant-table-tbody > tr:hover {
            background-color: #e8f5e8 !important;
          }
          .ant-pagination .ant-pagination-item-active {
            background-color: #1a3d1f !important;
            border-color: #1a3d1f !important;
          }
          .ant-pagination .ant-pagination-item-active a {
            color: white !important;
          }
          .ant-table-thead > tr > th .anticon {
            color: white !important;
          }
          .ant-table-filter-trigger {
            color: white !important;
          }
          .ant-table-column-sorter {
            color: white !important;
          }
        `}
      </style>
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e8f5e8 0%, #f0f9f0 100%)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: window.innerWidth <= 768 ? '12px' : '24px' }}>
          {/* Table with built-in features */}
          <Card>
            <div style={{ marginBottom: '16px' }}>
              <h1 style={{ 
                fontSize: '32px', 
                fontWeight: 'bold', 
                background: 'linear-gradient(135deg, #1a3d1f 0%, #2d5a32 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '8px',
                textAlign: 'left'
              }}>
                Browse Profiles
              </h1>
              <p style={{ 
                color: '#1a3d1f', 
                fontSize: '16px',
                fontWeight: '600',
                margin: 0
              }}>
                {profiles.length} profiles found
              </p>
            </div>
            <Table
              columns={columns}
              dataSource={profiles}
              rowKey="id"
              scroll={{ x: 800 }}
              pagination={{
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} profiles`,
              }}
            />
          </Card>

          {/* Enterprise Profile Modal */}
          {selectedProfile && (
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: window.innerWidth <= 768 ? '8px' : '16px' }}>
              <div style={{ background: 'white', borderRadius: window.innerWidth <= 768 ? '12px' : '24px', maxWidth: window.innerWidth <= 768 ? '100%' : '1400px', width: '100%', height: window.innerWidth <= 768 ? '100vh' : '95vh', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.15)' }}>
                {/* Modal Header */}
                <div style={{ background: 'linear-gradient(135deg, #1a3d1f 0%, #2d5a32 100%)', padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '64px', height: '64px', background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <UserOutlined style={{ fontSize: '32px', color: 'white' }} />
                    </div>
                    <div>
                      <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', margin: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {selectedProfile.name}
                        {selectedProfile.verified && (
                          <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '50%', padding: '4px' }}>
                            <svg style={{ width: '20px', height: '20px', color: 'white' }} fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </h1>
                      <p style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>
                        {selectedProfile.age} years • {selectedProfile.location} • {selectedProfile.profession}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProfile(null)}
                    style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s ease' }}
                    onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
                    onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
                  >
                    <svg style={{ width: '24px', height: '24px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Modal Body */}
                <div style={{ display: window.innerWidth <= 768 ? 'block' : 'flex', height: window.innerWidth <= 768 ? 'calc(100vh - 120px)' : 'calc(95vh - 120px)', overflowY: window.innerWidth <= 768 ? 'scroll' : 'hidden' }}>
                  {/* Left Side - User Images */}
                  <div style={{ width: window.innerWidth <= 768 ? '100%' : '50%', background: '#f8f9fa', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: window.innerWidth <= 768 ? '50vh' : 'auto' }}>
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                      <div 
                        style={{ 
                          position: 'relative', 
                          background: 'white', 
                          borderRadius: '16px', 
                          overflow: 'hidden', 
                          boxShadow: '0 8px 24px rgba(0,0,0,0.1)', 
                          width: '100%', 
                          height: '100%', 
                          maxWidth: '450px',
                          maxHeight: '600px',
                          cursor: 'move'
                        }}
                        onWheel={(e) => {
                          e.preventDefault();
                          const delta = e.deltaY > 0 ? -0.1 : 0.1;
                          setUserImageZoom(prev => Math.max(0.5, Math.min(3, prev + delta)));
                        }}
                        onMouseDown={(e) => {
                          setIsUserImageDragging(true);
                          setUserImageDragStart({ x: e.clientX - userImagePosition.x, y: e.clientY - userImagePosition.y });
                        }}
                        onMouseMove={(e) => {
                          if (!isUserImageDragging) return;
                          setUserImagePosition({
                            x: e.clientX - userImageDragStart.x,
                            y: e.clientY - userImageDragStart.y
                          });
                        }}
                        onMouseUp={() => setIsUserImageDragging(false)}
                        onMouseLeave={() => setIsUserImageDragging(false)}
                      >
                        <div style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <button 
                            onClick={() => setUserImageZoom(prev => Math.min(3, prev + 0.2))} 
                            style={{ 
                              width: '36px', 
                              height: '36px', 
                              background: 'rgba(0,0,0,0.7)', 
                              border: 'none', 
                              borderRadius: '8px', 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              cursor: 'pointer', 
                              transition: 'all 0.2s ease',
                              backdropFilter: 'blur(4px)'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.9)'}
                            onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.7)'}
                            title="Zoom In"
                          >
                            <svg style={{ width: '18px', height: '18px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => setUserImageZoom(prev => Math.max(0.5, prev - 0.2))} 
                            style={{ 
                              width: '36px', 
                              height: '36px', 
                              background: 'rgba(0,0,0,0.7)', 
                              border: 'none', 
                              borderRadius: '8px', 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              cursor: 'pointer', 
                              transition: 'all 0.2s ease',
                              backdropFilter: 'blur(4px)'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.9)'}
                            onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.7)'}
                            title="Zoom Out"
                          >
                            <svg style={{ width: '18px', height: '18px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M18 12H6" />
                            </svg>
                          </button>
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation();
                              setUserImageZoom(1); 
                              setUserImagePosition({ x: 0, y: 0 }); 
                            }} 
                            style={{ 
                              width: '36px', 
                              height: '36px', 
                              background: 'rgba(0,0,0,0.7)', 
                              border: 'none', 
                              borderRadius: '8px', 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              cursor: 'pointer', 
                              transition: 'all 0.2s ease',
                              backdropFilter: 'blur(4px)'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.9)'}
                            onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.7)'}
                            title="Reset Zoom"
                          >
                            <svg style={{ width: '18px', height: '18px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => downloadImage(selectedProfile.images?.[currentImageIndex], `${selectedProfile.name}_photo_${currentImageIndex + 1}.jpg`)} 
                            style={{ 
                              width: '36px', 
                              height: '36px', 
                              background: 'rgba(0,0,0,0.7)', 
                              border: 'none', 
                              borderRadius: '8px', 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              cursor: 'pointer', 
                              transition: 'all 0.2s ease',
                              backdropFilter: 'blur(4px)'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.9)'}
                            onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.7)'}
                            title="Download Image"
                          >
                            <svg style={{ width: '18px', height: '18px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </button>
                        </div>
                        <img
                          src={selectedProfile.images?.[currentImageIndex] || "https://via.placeholder.com/400x500?text=No+Image"}
                          alt={selectedProfile.name}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            userSelect: 'none',
                            transform: `scale(${userImageZoom}) translate(${userImagePosition.x / userImageZoom}px, ${userImagePosition.y / userImageZoom}px)`,
                            transformOrigin: 'center center'
                          }}
                          draggable={false}
                        />

                        {selectedProfile.images && selectedProfile.images.length > 1 && (
                          <>
                            <button
                              onClick={() => setCurrentImageIndex((prev) => prev === 0 ? selectedProfile.images.length - 1 : prev - 1)}
                              style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '48px', height: '48px', background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s ease' }}
                            >
                              <svg style={{ width: '24px', height: '24px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                              </svg>
                            </button>

                            <button
                              onClick={() => setCurrentImageIndex((prev) => prev === selectedProfile.images.length - 1 ? 0 : prev + 1)}
                              style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', width: '48px', height: '48px', background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.3s ease' }}
                            >
                              <svg style={{ width: '24px', height: '24px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </button>

                            <div style={{ position: 'absolute', bottom: '16px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px' }}>
                              {selectedProfile.images.map((_, index) => (
                                <button
                                  key={index}
                                  onClick={() => setCurrentImageIndex(index)}
                                  style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    border: 'none',
                                    background: index === currentImageIndex ? 'white' : 'rgba(255,255,255,0.5)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                  }}
                                />
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Bio Data Image */}
                  <div style={{ width: window.innerWidth <= 768 ? '100%' : '50%', background: '#f1f3f4', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: window.innerWidth <= 768 ? '50vh' : 'auto' }}>
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                      <div 
                        style={{
                          cursor: 'move',
                          position: 'relative',
                          background: 'white',
                          borderRadius: '16px',
                          overflow: 'hidden',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                          width: '100%',
                          height: '100%',
                          maxWidth: '450px',
                          maxHeight: '600px'
                        }}
                        onWheel={(e) => {
                          e.preventDefault();
                          const delta = e.deltaY > 0 ? -0.1 : 0.1;
                          setBioImageZoom(prev => Math.max(0.5, Math.min(3, prev + delta)));
                        }}
                        onMouseDown={(e) => {
                          setIsDragging(true);
                          setDragStart({ x: e.clientX - bioImagePosition.x, y: e.clientY - bioImagePosition.y });
                        }}
                        onMouseMove={(e) => {
                          if (!isDragging) return;
                          setBioImagePosition({
                            x: e.clientX - dragStart.x,
                            y: e.clientY - dragStart.y
                          });
                        }}
                        onMouseUp={() => setIsDragging(false)}
                        onMouseLeave={() => setIsDragging(false)}
                      >
                        <div style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <button 
                            onClick={() => setBioImageZoom(prev => Math.min(3, prev + 0.2))} 
                            style={{ 
                              width: '36px', 
                              height: '36px', 
                              background: 'rgba(0,0,0,0.7)', 
                              border: 'none', 
                              borderRadius: '8px', 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              cursor: 'pointer', 
                              transition: 'all 0.2s ease',
                              backdropFilter: 'blur(4px)'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.9)'}
                            onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.7)'}
                            title="Zoom In"
                          >
                            <svg style={{ width: '18px', height: '18px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => setBioImageZoom(prev => Math.max(0.5, prev - 0.2))} 
                            style={{ 
                              width: '36px', 
                              height: '36px', 
                              background: 'rgba(0,0,0,0.7)', 
                              border: 'none', 
                              borderRadius: '8px', 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              cursor: 'pointer', 
                              transition: 'all 0.2s ease',
                              backdropFilter: 'blur(4px)'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.9)'}
                            onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.7)'}
                            title="Zoom Out"
                          >
                            <svg style={{ width: '18px', height: '18px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M18 12H6" />
                            </svg>
                          </button>
                          <button 
                            onClick={(e) => { 
                              e.stopPropagation();
                              setBioImageZoom(1); 
                              setBioImagePosition({ x: 0, y: 0 }); 
                            }} 
                            style={{ 
                              width: '36px', 
                              height: '36px', 
                              background: 'rgba(0,0,0,0.7)', 
                              border: 'none', 
                              borderRadius: '8px', 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              cursor: 'pointer', 
                              transition: 'all 0.2s ease',
                              backdropFilter: 'blur(4px)'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.9)'}
                            onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.7)'}
                            title="Reset Zoom"
                          >
                            <svg style={{ width: '18px', height: '18px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                          </button>
                          <button 
                            onClick={() => downloadImage(selectedProfile.bioDataImage, `${selectedProfile.name}_biodata.jpg`)} 
                            style={{ 
                              width: '36px', 
                              height: '36px', 
                              background: 'rgba(0,0,0,0.7)', 
                              border: 'none', 
                              borderRadius: '8px', 
                              display: 'flex', 
                              alignItems: 'center', 
                              justifyContent: 'center', 
                              cursor: 'pointer', 
                              transition: 'all 0.2s ease',
                              backdropFilter: 'blur(4px)'
                            }}
                            onMouseEnter={(e) => e.target.style.background = 'rgba(0,0,0,0.9)'}
                            onMouseLeave={(e) => e.target.style.background = 'rgba(0,0,0,0.7)'}
                            title="Download Bio Data"
                          >
                            <svg style={{ width: '18px', height: '18px', color: 'white' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </button>
                        </div>
                        <img
                          src={selectedProfile.bioDataImage || "https://via.placeholder.com/600x800?text=Bio+Data"}
                          alt="Bio Data"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            userSelect: 'none',
                            transform: `scale(${bioImageZoom}) translate(${bioImagePosition.x / bioImageZoom}px, ${bioImagePosition.y / bioImageZoom}px)`,
                            transformOrigin: 'center center'
                          }}
                          draggable={false}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
};

export default Profiles;