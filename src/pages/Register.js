import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Form, Input, Button, Select, Upload, Row, Col, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, UploadOutlined, EyeTwoTone, EyeInvisibleOutlined } from '@ant-design/icons';

const { Option } = Select;
const { Text, Title } = Typography;

const Register = () => {
  const [form] = Form.useForm();
  const [age, setAge] = useState('');
  const [occupation, setOccupation] = useState('');

  const calculateAge = (dob) => {
    if (!dob) return '';
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleDobChange = (date, dateString) => {
    const calculatedAge = calculateAge(dateString);
    setAge(calculatedAge);
    form.setFieldsValue({ age: calculatedAge });
  };

  const handleProfilePhotosUpload = ({ fileList }) => {
    if (fileList.length > 4) {
      message.error('Maximum 4 images allowed');
      return false;
    }
    return true;
  };

  const handleSubmit = (values) => {
    console.log('Registration attempt:', values);
    message.success('Registration successful!');
  };

  return (
    <>
      <style>
        {`
          .ant-form-item {
            margin-bottom: 0 !important;
          }
        `}
      </style>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a3d1f 0%, #2d5a32 100%)',
        padding: '20px 20px'
      }}>
      <div style={{maxWidth: '800px', margin: '0 auto'}}>
        <Card style={{
          borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          border: 'none'
        }}>
          <div style={{textAlign: 'center', marginBottom: '32px'}}>
            <Title level={2} style={{color: '#2c3e50', marginBottom: '8px'}}>
              Create Your Profile
            </Title>
            <Text style={{fontSize: '16px', color: '#7f8c8d'}}>
              Join our trusted matrimonial platform
            </Text>
          </div>

          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            size="large"
          >
            <Row gutter={[16, 8]}>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Full Name"
                  name="fullName"
                  rules={[{ required: true, message: 'Please enter your full name' }]}
                >
                  <Input placeholder="Enter your full name" />
                </Form.Item>
              </Col>
              
              <Col xs={24} md={12}>
                <Form.Item
                  label="Date of Birth"
                  name="dob"
                  rules={[{ required: true, message: 'Please select your date of birth' }]}
                >
                  <Input 
                    type="date"
                    onChange={(e) => handleDobChange(null, e.target.value)}
                  />
                </Form.Item>
              </Col>
              
              <Col xs={24} md={12}>
                <Form.Item
                  label="Phone Number"
                  name="phone"
                  rules={[{ required: true, message: 'Please enter your phone number' }]}
                >
                  <Input placeholder="Enter your phone number" />
                </Form.Item>
              </Col>
              
              <Col xs={24} md={12}>
                <Form.Item
                  label="Age"
                  name="age"
                >
                  <Input 
                    disabled
                    placeholder="Automatically populated"
                    value={age}
                  />
                </Form.Item>
              </Col>
              
              <Col xs={24} md={8}>
                <Form.Item
                  label="Gender"
                  name="gender"
                  rules={[{ required: true, message: 'Please select gender' }]}
                >
                  <Select placeholder="Select Gender">
                    <Option value="male">Male</Option>
                    <Option value="female">Female</Option>
                  </Select>
                </Form.Item>
              </Col>
              
              <Col xs={24} md={8}>
                <Form.Item
                  label="Religion"
                  name="religion"
                  initialValue="islam"
                >
                  <Select disabled>
                    <Option value="islam">Islam</Option>
                  </Select>
                </Form.Item>
              </Col>
              
              <Col xs={24} md={8}>
                <Form.Item
                  label="Mother Tongue"
                  name="motherTongue"
                  initialValue="urdu"
                >
                  <Select disabled>
                    <Option value="urdu">Urdu</Option>
                  </Select>
                </Form.Item>
              </Col>
              
              <Col xs={24} md={8}>
                <Form.Item
                  label="State"
                  name="state"
                  initialValue="andhra-pradesh"
                >
                  <Select disabled>
                    <Option value="andhra-pradesh">Andhra Pradesh</Option>
                  </Select>
                </Form.Item>
              </Col>
              
              <Col xs={24} md={8}>
                <Form.Item
                  label="Location"
                  name="location"
                  rules={[{ required: true, message: 'Please select location' }]}
                >
                  <Select placeholder="Select Location">
                    <Option value="mydukur">Mydukur</Option>
                    <Option value="kadapa">Kadapa</Option>
                    <Option value="rayachoti">Rayachoti</Option>
                    <Option value="proddatur">Proddatur</Option>
                    <Option value="rajampet">Rajampet</Option>
                  </Select>
                </Form.Item>
              </Col>
              
              <Col xs={24}>
                <Form.Item
                  label="Address Details"
                  name="address"
                  rules={[{ required: true, message: 'Please enter your address' }]}
                >
                  <Input.TextArea 
                    placeholder="Enter your complete address"
                    rows={3}
                  />
                </Form.Item>
              </Col>
              
              <Col xs={24} md={12}>
                <Form.Item
                  label="Occupation"
                  name="occupation"
                  rules={[{ required: true, message: 'Please select occupation' }]}
                >
                  <Select 
                    placeholder="Select Occupation"
                    onChange={(value) => setOccupation(value)}
                  >
                    <Option value="job">Job</Option>
                    <Option value="no-job">No Job</Option>
                  </Select>
                </Form.Item>
              </Col>
              
              <Col xs={24} md={12}>
                <Form.Item
                  label="Education"
                  name="education"
                  rules={[{ required: true, message: 'Please select education' }]}
                >
                  <Select placeholder="Select Education">
                    <Option value="tenth">Tenth</Option>
                    <Option value="intermediate">Intermediate</Option>
                    <Option value="btech">B.Tech</Option>
                    <Option value="be">B.E</Option>
                    <Option value="bsc">BSC</Option>
                    <Option value="msc">MSC</Option>
                    <Option value="mca">MCA</Option>
                    <Option value="mba">MBA</Option>
                  </Select>
                </Form.Item>
              </Col>
              
              {occupation === 'job' && (
                <Col xs={24}>
                  <Form.Item
                    label="Job Details"
                    name="jobDetails"
                    rules={[{ required: true, message: 'Please enter job details' }]}
                  >
                    <Input placeholder="Enter your job title, company, or profession details" />
                  </Form.Item>
                </Col>
              )}
              
              <Col xs={24} md={12}>
                <Form.Item
                  label="Profile Photos (Max 4)"
                  name="profilePhotos"
                  rules={[{ required: true, message: 'Please upload profile photos' }]}
                >
                  <Upload
                    multiple
                    accept="image/*"
                    maxCount={4}
                    beforeUpload={() => false}
                    onChange={handleProfilePhotosUpload}
                  >
                    <Button icon={<UploadOutlined />}>Upload Photos</Button>
                  </Upload>
                </Form.Item>
              </Col>
              
              <Col xs={24} md={12}>
                <Form.Item
                  label="Bio Data Image"
                  name="bioDataImage"
                  rules={[{ required: true, message: 'Please upload bio data image' }]}
                >
                  <Upload
                    accept="image/*"
                    maxCount={1}
                    beforeUpload={() => false}
                  >
                    <Button icon={<UploadOutlined />}>Upload Bio Data</Button>
                  </Upload>
                </Form.Item>
              </Col>
              
              <Col xs={24} md={12}>
                <Form.Item
                  label="Password"
                  name="password"
                  rules={[
                    { required: true, message: 'Please enter password' },
                    { min: 6, message: 'Password must be at least 6 characters' }
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="Create password"
                    iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  />
                </Form.Item>
              </Col>
              
              <Col xs={24} md={12}>
                <Form.Item
                  label="Confirm Password"
                  name="confirmPassword"
                  dependencies={['password']}
                  rules={[
                    { required: true, message: 'Please confirm password' },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue('password') === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(new Error('Passwords do not match'));
                      }
                    }),
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="Confirm password"
                    iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  />
                </Form.Item>
              </Col>
            </Row>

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
                Create Account
              </Button>
            </Form.Item>
          </Form>

          <div style={{textAlign: 'center', marginTop: '24px'}}>
            <Text style={{color: '#666'}}>
              Already have an account?{' '}
              <Link to="/login" style={{color: '#1a3d1f', fontWeight: '600'}}>
                Sign In
              </Link>
            </Text>
          </div>
        </Card>
      </div>
    </div>
    </>
  );
};

export default Register;