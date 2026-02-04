export const loginDatas = [
    { testName: 'LOGIN - WITHOUT USERNAME AND PASSWORD', username: undefined, password: '', expectedVisibleText: 'Login failed', isSuccess: false },
    { testName: 'LOGIN - WITHOUT PASSWORD', username: 'datvt', password: '', expectedVisibleText: 'Login failed', isSuccess: false },
    { testName: 'LOGIN - WITHOUT USERNAME', username: '', password: 'abc@123', expectedVisibleText: 'Login failed', isSuccess: false },
    { testName: 'LOGIN - FAILED', username: 'datvt', password: 'abc@123', expectedVisibleText: 'Login failed', isSuccess: false },
    { testName: 'LOGIN - SUCCESS', username: 'admin', password: '123456', expectedVisibleText: 'Login success', isSuccess: true }
]

