const name = 'Raphael';
const age = 22;
const city = 'Butuan City';
const score = 75;

console.log(`Hi, I'm ${name}, ${age} years old from ${city}`);

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

function calculateAge(birthYear){
  return 2026 - birthYear;
}

console.log(calculateAge(1997));

const getGrade = (score) => {
  if (score >= 90) return 'Excellent';
  else if (score >= 75) return 'Good';
  else if (score >= 50) return 'Average';
  else return 'Failed';
};

console.log(getGrade(85)); // should return 'Good'
console.log(getGrade(95)); // should return 'Excellent'


const skills = [ 'HTML', 'CSS', 'JAVASCRIPT', 'REACT', 'PHP'];

skills.push('MYSQL');

const skillsWithA = skills.filter(skill => skill.includes('A'));

console.log(skillsWithA);

const profile = { name: `Raphael`, age: 22 , city: `Butuan City`, skills: skills
  ,introduce(){
   return `Hi, I'm ${this.name}, ${this.age} years old, from ${this.city}. I know ${this.skills.join(", ")}.`;
  }
};

console.log(profile.introduce());

const title = document.querySelector('h1');

title.textContent = 'Raphael Wayne Culaba - Frontend Developer';

const fontStyle = document.querySelector('body');

fontStyle.style.fontFamily = 'Georgia, serif';

const hobby = document.querySelectorAll('.hobby');

hobby.forEach((item) =>{
  item.textContent = `✅ ${item.textContent}`;
});

const newItem = document.createElement('li');
newItem.textContent = 'Coding';
const list = document.querySelector('ul');
list.appendChild(newItem);

const button = document.querySelector('#changeTitle');
button.addEventListener('click', () => {
  title.textContent = 'You clicked the button!';
});

const form = document.querySelector('form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log(event.target);
});

document.addEventListener("keydown", (event) => {
  if (event.key === 'Enter'){
    console.log('Enter key pressed');
  }
});

const wait = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });
};

const loadData = async () => {
  try {
    await wait();
    console.log('Data loaded after 2 seconds!');
  } catch (error){
    console.log(error);
  };
};

loadData();
console.log('Loading.....');

const getPost = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
    if(!response.ok){
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data.title);
    console.log(data.body);
  } catch (error){
    console.log('Error:', error);
  }
};

const getUsers = async () => {
  try{
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await response.json();

  users.forEach(user => {
    console.log(user.name, user.email);
  });
  } catch (error){
    console.log('Error:', error);
  }
};

getPost();
getUsers();

const divide = (a, b) => {
  if (b === 0){
    throw new Error('Cannot be divided by zero');
  }
  return a / b;
};

try{
  console.log(divide(10, 2));
  console.log(divide(10, 0));
} catch (error){
  console.log(error.message);
} finally{
  console.log('Division attempt complete');
}

function parseData(str){
  try{
    const data = JSON.parse(str);
    console.log(data);
    return data;
  } catch (error){
    console.log('Invalid JSON');
  }
}

parseData('{"name": "Raphael"}'); // valid JSON
parseData('invalid'); // invalid JSON

// 1. Destructure name, age, and city from profile
const { name, age, city } = profile;
console.log(name, age, city);

// 2. Spread operator to combine skills array with new skills
const allSkills = [...profile.skills, 'Node.js', 'TypeScript'];
console.log(allSkills);

// 3. Rest parameter - getFirst logs only the first argument
function getFirst(...args) {
  console.log(args[0]);
}
getFirst('a', 'b', 'c');

// 4. Optional chaining - safely access profile.address?.city
console.log(profile.address?.city);

// 5. Nullish coalescing - log profile.nickname ?? 'No nickname set'
console.log(profile.nickname ?? 'No nickname set');