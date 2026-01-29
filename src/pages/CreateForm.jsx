import React, { useEffect, useState } from 'react';
import { Formik, Form, Field } from 'formik';
import {
    Box,
    Button,
    Typography,
    TextField,
    InputLabel,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from '@mui/material';
import axios from 'axios';
import PublicLayout from './PublicLayout';

const CreateForm = () => {
    const [users, setUsers] = useState([]);
    const initialValues = {
        name: '',
        email: '',
        password: '',
        profile: null,
    };

    // Fetch users on mount
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = () => {
        axios
            .get('http://localhost:3000/users/signup/')
            .then((res) => setUsers(res.data.data))
            .catch((err) => console.log(err));
    };

    // Handle form submit
    const handleSubmit = (values, { resetForm }) => {
        const formData = new FormData();
        formData.append('name', values.name);
        formData.append('email', values.email);
        formData.append('password', values.password);
        if (values.profile) formData.append('profile', values.profile);

        axios
            .post('http://localhost:3000/users/signup/', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            })
            .then((res) => {
                // Add new user to local state immediately
                setUsers((prev) => [...prev, res.data.user]); // Assuming backend returns new user in res.data.user
                resetForm();
            })
            .catch((err) => console.log(err));
    };

    const deleteUser = (id) => {
        axios
            .delete(`http://localhost:3000/users/signup/${id}`)
            .then(() => {
                // Remove user from local state
                setUsers((prev) => prev.filter((user) => user._id !== id));
            })
            .catch((err) => console.log(err));
    };

    return (
        <PublicLayout>
            <Box
                sx={{
                    maxWidth: 500,
                    margin: 'auto',
                    mt: 5,
                    p: 3,
                    boxShadow: 3,
                    borderRadius: 2,
                    backgroundColor: 'white',
                }}
            >
                <Typography variant="h4" align="center" gutterBottom>
                    Create Account
                </Typography>

                <Formik initialValues={initialValues} onSubmit={handleSubmit}>
                    {({ setFieldValue }) => (
                        <Form encType="multipart/form-data">
                            <Box sx={{ mb: 2 }}>
                                <Field
                                    name="name"
                                    as={TextField}
                                    label="Name"
                                    variant="outlined"
                                    fullWidth
                                />
                            </Box>

                            <Box sx={{ mb: 2 }}>
                                <Field
                                    name="email"
                                    as={TextField}
                                    label="Email"
                                    type="email"
                                    variant="outlined"
                                    fullWidth
                                />
                            </Box>

                            <Box sx={{ mb: 2 }}>
                                <Field
                                    name="password"
                                    as={TextField}
                                    label="Password"
                                    type="password"
                                    variant="outlined"
                                    fullWidth
                                />
                            </Box>

                            <Box sx={{ mb: 3 }}>
                                <InputLabel htmlFor="profile-upload" sx={{ mb: 1 }}>
                                    Upload Profile Picture
                                </InputLabel>
                                <input
                                    id="profile-upload"
                                    name="profile"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setFieldValue('profile', e.target.files[0])}
                                    style={{ display: 'block' }}
                                />
                            </Box>

                            <Button
                                type="submit"
                                variant="contained"
                                sx={{ backgroundColor: 'black', color: 'white' }}
                                fullWidth
                            >
                                Create Account
                            </Button>
                        </Form>
                    )}
                </Formik>

                {/* Users Table */}
                <TableContainer component={Paper} sx={{ mt: 5 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Password</TableCell>
                                <TableCell>Profile</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.map((user, index) => (
                                <TableRow key={user._id}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.password}</TableCell>
                                    <TableCell>
                                        {user.profile ? (
                                            <img
                                                src={`http://localhost:3000/${user.profile}`}
                                                alt="Profile"
                                                width={50}
                                                height={50}
                                            />
                                        ) : (
                                            'No Image'
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Button
                                            variant="contained"
                                            color="error"
                                            onClick={() => deleteUser(user._id)}
                                        >
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>
        </PublicLayout>
    );
};

export default CreateForm;
