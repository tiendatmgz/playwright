
const userNameDatas = [undefined, '', 'abcd', 'abcde', 'abcdefhg']
const emailTestDatas = ['test@gmail.com', 'user.name@gmail.com', 'user_name@gmail.com', 'user-name@gmail.com', 'user+1@gmail.com', 'abc123@yahoo.com', 'mail@test.co', 'mail@test.co.uk', '', undefined, '   54765   ', 'plainaddress', '@gmail.com', 'user@', 'user@gmail', 'user@gmail.', 'user@.com', 'user@@gmail.com', 'user gmail@gmail.com', 'user@gmail .com', 'user@gmail..com', 'user@-gmail.com',];

const passwordTestsDatas = ['abc12345', 'password1', 'Test2024', 'hello123', 'datvt123', 'user2025', 'abcde12345', 'Login123', 'maytinh01', 'network28', 'Abc12345', 'Password1', 'TestUser9', 'Hello2025', 'Dat12345', 'LoginTest8', 'Network28', 'Computer9', 'a1b2c3d4', 'abc123456789', 'USER1234', 'user0000']

const confirmPasswordTestDatas = [
    { password: 'abc12345', confirmPassword: 'abc12345' },
    { password: 'Abcdef12', confirmPassword: 'Abcdef12' },
    { password: 'testpass123', confirmPassword: 'testpass123' },
    { password: 'abc123', confirmPassword: 'abc123' },
    { password: 'abcdefgh', confirmPassword: 'abcdefgh' },
    { password: '12345678', confirmPassword: '12345678' },
    { password: 'abc12345', confirmPassword: 'abc123456' }
];
const ageTestDatas = {max:20,min:-1}
export { userNameDatas, emailTestDatas, passwordTestsDatas, confirmPasswordTestDatas ,ageTestDatas}
