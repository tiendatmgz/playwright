import { expect } from '@playwright/test';
import { emailRegex, passwordRegex } from '../config/test.config';

//@ts-check
export class RegisterAccount {
    /**
     * @param {*} page 
     */
    constructor(page) {
        this.page = page

        //input
        this.username = page.getByRole('textbox', { name: 'Username' });
        this.email = page.getByRole('textbox', { name: 'Email' });
        this.password = page.getByRole('textbox', { name: 'Password', exact: true });
        this.confirmPassword = page.getByRole('textbox', { name: 'Confirm Password' });
        this.age = page.getByRole('spinbutton', { name: 'Age' });
        this.male = page.getByRole('radio', { name: 'Male', exact: true });
        this.female = page.getByRole('radio', { name: 'Female', exact: true });
        this.iAgreeWithTerms = page.getByRole('checkbox', { name: 'I agree with terms' });

        // valid
        this.validUsername = page.getByText('Username phải ≥ 5 ký tự')
        this.validEmail = page.getByText('Email không hợp lệ')
        this.validPassword = page.getByText('Password ≥ 8 ký tự, gồm chữ & số')
        this.validConfirmPassword = page.getByText('Password không khớp')
        this.validAge = page.getByText('Tuổi phải ≥ 18')
        this.validGender = page.getByText('Vui lòng chọn giới tính')
        this.validIAgreeWithTerms = page.getByText('Bạn phải đồng ý điều khoản')

        // button
        this.registerBtn = page.getByRole('button', { name: 'Register' });

        // state
        this.registerSuccess = page.getByText('Register success');

    }

    // region fillRegisterAccount
    /**
     * @param {*} param0 { username, email, password, confirmPassword, age, gender, iAgreeWithTerms }
     */
    async fillRegisterAccount({ username, email, password, confirmPassword, age, gender, iAgreeWithTerms }) {
        if (username !== undefined) await this.username.fill(username);
        if (email !== undefined) await this.email.fill(email);
        if (password !== undefined) await this.password.fill(password);
        if (confirmPassword !== undefined) await this.confirmPassword.fill(confirmPassword);
        if (age !== undefined && age !== null) await this.age.fill(age + '');
        if (gender !== undefined && gender === 'male') await this.male.check();
        if (gender !== undefined && gender === 'female') await this.female.check();
        if (iAgreeWithTerms === true) await this.iAgreeWithTerms.check();
        if (iAgreeWithTerms === false) await this.iAgreeWithTerms.uncheck();
    }

    // region username_fill_and_valid
    /**
     * @param {*} value 
     */
    async username_fill_and_valid(value) {
        let valid = false
        if (value !== undefined) {
            await this.get_field('username').fill(value)
            if (value !== '' && value.length >= 5) {
                valid = true
            }
        }
        await this.registerBtn.click();
        await this.expect_field_error('username', valid)

    }

    // region email_fill_and_valid
    /**
    * @param {*} value 
    */
    async email_fill_and_valid(value) {
        let valid = false
        if (value !== undefined) {
            await this.get_field('email').fill(value)
            if (emailRegex.test(value)) {
                valid = true
            }
        }
        await this.registerBtn.click();
        await this.expect_field_error('email', valid)
    }

    // region password_fill_and_valid
    /**
    * @param {*} value 
    */
    async password_fill_and_valid(value) {
        let valid = false
        if (value !== undefined) {
            await this.get_field('password').fill(value)
            if (passwordRegex.test(value)) {
                valid = true
            }
        }
        await this.registerBtn.click();
        await this.expect_field_error('password', valid)
    }

    // region confirm_password_fill_and_valid
    /**
     * @param {Object} param0 
     * @param {*} param0.password 
     * @param {*} param0.confirmPassword 
    */
    async confirm_password_fill_and_valid({ password, confirmPassword }) {
        let valid = false;
        if (password !== undefined) await this.get_field('password').fill(password);
        if (confirmPassword !== undefined) await this.get_field('confirmPassword').fill(confirmPassword);
        let passwordValue = await this.get_field('password').inputValue();
        let confirmPasswordValue = await this.get_field('confirmPassword').inputValue();
        if (passwordValue === confirmPasswordValue) {
            valid = true;
        }
        await this.registerBtn.click();
        await this.expect_field_error('confirmPassword', valid)
    }

    // region age_fill_and_valid
    /**
    * @param {number} value 
    */
    async age_fill_and_valid(value) {
        let valid = false
        if (value !== undefined && value !== null) {
            await this.get_field('age').fill(value + '')
            if (value >= 18) {
                valid = true
            }
        }
        await this.registerBtn.click();
        await this.expect_field_error('age', valid)
    }

    // region expect_field_error
    /**
     * @param {'username'|'email'|'password'|'confirmPassword'|'age'|'gender'|'iAgreeWithTerms'} fieldName 
     *      field name to check valid
     * @param {boolean} isVisible 
     *      true -> valid text visible|false -> valid text hidden
     * @returns {Promise<void>}
     */
    async expect_field_error(fieldName, valid) {
        let field = this.get_valid_message(fieldName)
        if (valid === true) await expect(field).toBeHidden();
        if (valid === false) await expect(field).toBeVisible();

    }

    // region expect_visible_register_success_text
    /**
     * @param {boolean} isVisible 
     *      true -> Register Success text visible|false -> Register Success text hidden
     */
    async expect_visible_register_success_text(isVisible) {
        if (isVisible === true) await expect(this.registerSuccess).toBeVisible();
        if (isVisible === false) await expect(this.registerSuccess).toBeHidden();
    }

    // region get_valid_message
    /**
     * @param {'username'|'email'|'password'|'confirmPassword'|'age'|'gender'|'iAgreeWithTerms'} fieldName
     * fieldName for valid message
     * @returns {locator}
     */
    get_valid_message(fieldName) {
        switch (fieldName) {
            case 'username':
                return this.validUsername
            case 'email':
                return this.validEmail
            case 'password':
                return this.validPassword
            case 'confirmPassword':
                return this.validConfirmPassword
            case 'age':
                return this.validAge
            case 'gender':
                return this.validGender
            case 'iAgreeWithTerms':
                return this.validIAgreeWithTerms
        }
    }

    // region get_field
    /**
     * @param {'username'|'email'|'password'|'confirmPassword'|'age'|'male'|'female'|'iAgreeWithTerms'} fieldName 
     * inputText name
     * @returns {locator}
     */
    get_field(fieldName) {
        switch (fieldName) {
            case 'username':
                return this.username
            case 'email':
                return this.email
            case 'password':
                return this.password
            case 'confirmPassword':
                return this.confirmPassword
            case 'age':
                return this.age
            case 'male':
                return this.male
            case 'female':
                return this.female
            case 'iAgreeWithTerms':
                return this.iAgreeWithTerms
        };
    }
}