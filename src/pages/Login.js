import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { PhoneOutlined, LockOutlined, EyeTwoTone, EyeInvisibleOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;

const Login = () => {
  const [form] = Form.useForm();

  const handleSubmit = (values) => {
    console.log('Login attempt:', values);
    message.success('Login successful!');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a3d1f 0%, #2d5a32 100%)',
      padding: '40px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{maxWidth: '400px', width: '100%'}}>
        <Card style={{
          borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          border: 'none'
        }}>
          <div style={{textAlign: 'center', marginBottom: '32px'}}>
            <Title level={2} style={{color: '#2c3e50', marginBottom: '8px'}}>
              Welcome Back
            </Title>
            <Text style={{fontSize: '16px', color: '#7f8c8d'}}>
              Sign in to find your perfect match
            </Text>
          </div>

          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            size="large"
          >
            <Form.Item
              label="Mobile Number"
              name="mobile"
              rules={[
                { required: true, message: 'Please enter your mobile number' },
                { pattern: /^[0-9]{10}$/, message: 'Please enter a valid 10-digit mobile number' }
              ]}
            >
              <Input 
                prefix={<PhoneOutlined />}
                placeholder="Enter your mobile number"
                maxLength={10}
                onKeyPress={(e) => {
                  if (!/[0-9]/.test(e.key)) {
                    e.preventDefault();
                  }
                }}
              />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: 'Please enter your password' }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter your password"
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              />
            </Form.Item>

            <Form.Item style={{marginTop: '32px'}}>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                style={{
                  background: '#1a3d1f',
                  borderColor: '#1a3d1f',
                  height: '48px',
                  fontSize: '16px',
                  fontWeight: '600'
                }}
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <div style={{textAlign: 'center', marginTop: '24px'}}>
            <Text style={{color: '#666'}}>
              Don't have an account?{' '}
              <Link to="/register" style={{color: '#1a3d1f', fontWeight: '600'}}>
                Create Profile
              </Link>
            </Text>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;