/**
 * Task 2: Form Component submit handling
 * 
 * REQUIREMENTS:
 * 1. Make form submit handling with input values
 * 2. Implement basic validation for each field
 * 3. Add async submit handling that simulates an API call (you can use setTimeout)
 * 5. Reset form after successful submission
 * 
 */

export default function FormComponent() {
  return (
    <form>
      <div>
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
        />
      </div>

      <div>
        <label>Surname</label>
        <input
          type="text"
          name="surname"
          placeholder="Enter your surname"
        />
      </div>

      <div>
        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter your phone number"
        />
      </div>

      <button
        type="button"
      >
        Submit
      </button>
    </form>
  );
}
