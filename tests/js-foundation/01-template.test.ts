import { emailTemplate } from '../../src/js-foundation/01-template';

describe('01-template', () => {
  test('should be defined', () => {
    expect(emailTemplate).toContain('Hello World');
    expect(emailTemplate).toContain('This is a test email');
  });

  test('should contain the template ID', () => {
    expect(emailTemplate).toMatch(/Template ID: {{templateId}}/);
  });
});