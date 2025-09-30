import { execute } from '../../src/services/dummy-service';
import { helper } from '../../src/services/helper-service';

// Mock the helper function to control its output during tests
jest.mock('../../src/services/helper-service');

// test('execute returns correct string', () => {

//     // Arrange
//     helper.mockReturnValue(true);

//     // Act
//     const result = execute();

//     // Assert
//     expect(result).toBe('Learning Backend Development');
// });

test('execute returns correct string for both branches', () => {
  // Arrange
  helper.mockReturnValueOnce(true).mockReturnValueOnce(false);

  // Act
  const result1 = execute();
  const result2 = execute();

  // Assert
  expect(result1).toBe('Learning Backend Development');
  expect(result2).toBe('Learning Unit Testing');
});



test('execute returns one of the expected strings', () => {

    // const result = execute();
    // Assert that the result is one of the expected strings
    // expect(result).toBe('Learning Backend Development');

  // or you can use regex to match either of the two strings
   //expect(result).toMatch(/Learning (Backend Development|Unit Testing)/);
   
   

    // Mock Math.random to control the randomness
    // jest.spyOn(Math, 'random').mockReturnValue(0.6); // Mock to return a value that makes helper return true
    // const result = execute();
    // expect(result).toBe('Learning Backend Development');
    // Math.random.mockRestore(); // Restore original implementation

    // // Test for the other branch
    // jest.spyOn(Math, 'random').mockReturnValue(0.3); // Mock to return a value that makes helper return false
    // const result2 = execute();
    // expect(result2).toBe('Learning Unit Testing');
    // Math.random.mockRestore(); // Restore original implementation

   
    
});
