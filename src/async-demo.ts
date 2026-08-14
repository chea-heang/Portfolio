// ==========================================
// COMPREHENSIVE ASYNC / AWAIT & JSON FETCHING DEMO
// ==========================================

// ១. Interfaces សម្រាប់កំណត់ទម្រង់ JSON Data ពី Server
interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
}

interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

interface UserProfile {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: Address;
  company: Company;
}

interface UserPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface UserTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

// ==========================================
// 2. FETCH FUNCTIONS (GET, POST, PARALLEL)
// ==========================================

// ១. GET Single User Profile (Nested JSON Object)
async function fetchUserProfile(userId: number): Promise<UserProfile | null> {
  const url = `https://jsonplaceholder.typicode.com/users/${userId}`;

  try {
    console.log(`📡 [GET] កំពុង Fetch ព័ត៌មាន User ID: ${userId}...`);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error status: ${response.status}`);
    }

    // ប្រើ await response.json() ដើម្បីបំប្លែង JSON string ទៅជា TS Object
    const userData: UserProfile = await response.json();
    return userData;

  } catch (error: any) {
    console.error(`❌ បរាជ័យក្នុងការ Fetch User:`, error.message);
    return null;
  }
}

// ២. GET User Posts (JSON Array of Objects)
async function fetchUserPosts(userId: number): Promise<UserPost[]> {
  const url = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

  try {
    console.log(`📝 [GET] កំពុង Fetch អត្ថបទ Posts របស់ User ID: ${userId}...`);
    const response = await fetch(url);

    if (!response.ok) throw new Error(`HTTP Error status: ${response.status}`);

    const posts: UserPost[] = await response.json();
    return posts;

  } catch (error: any) {
    console.error(`❌ បរាជ័យក្នុងការ Fetch Posts:`, error.message);
    return [];
  }
}

// ៣. GET User Todos (JSON Array + Filtering)
async function fetchUserTodos(userId: number): Promise<UserTodo[]> {
  const url = `https://jsonplaceholder.typicode.com/todos?userId=${userId}`;

  try {
    console.log(`☑️ [GET] កំពុង Fetch បញ្ជីការងារ Todos របស់ User ID: ${userId}...`);
    const response = await fetch(url);

    if (!response.ok) throw new Error(`HTTP Error status: ${response.status}`);

    const todos: UserTodo[] = await response.json();
    return todos;

  } catch (error: any) {
    console.error(`❌ បរាជ័យក្នុងការ Fetch Todos:`, error.message);
    return [];
  }
}

// ៤. POST New User (Sending JSON payload to Server)
async function createNewUser(newUserData: Omit<UserProfile, "id">): Promise<UserProfile | null> {
  const url = "https://jsonplaceholder.typicode.com/users";

  try {
    console.log(`🚀 [POST] កំពុងផ្ញើ JSON Data ទៅកាន់ Server ដើម្បីបង្កើត User ថ្មី...`);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
      // បំប្លែង JS Object ទៅជា JSON String ដើម្បីផ្ញើទៅ Server
      body: JSON.stringify(newUserData),
    });

    if (!response.ok) throw new Error(`HTTP Error status: ${response.status}`);

    // ទទួលបាន Response មកវិញជា JSON Object ដែលមាន ID បង្កើតដោយ Server
    const createdUser: UserProfile = await response.json();
    return createdUser;

  } catch (error: any) {
    console.error(`❌ បរាជ័យក្នុងការបង្កើត User ថ្មី:`, error.message);
    return null;
  }
}

// ៥. Parallel JSON Fetching: User Profile + Posts + Todos ក្នុងពេលតែមួយ
async function fetchFullUserDashboard(userId: number) {
  console.log(`\n==========================================`);
  console.log(`=== PARALLEL FETCHING (PROFILE + POSTS + TODOS) ===`);
  console.log(`==========================================`);

  const startTime = Date.now();

  // ប្រើ Promise.all ដើម្បីទាញយកទិន្នន័យ JSON ទាំង ៣ ប្រភពក្នុងពេលដំណាលគ្នា
  const [user, posts, todos] = await Promise.all([
    fetchUserProfile(userId),
    fetchUserPosts(userId),
    fetchUserTodos(userId),
  ]);

  const duration = Date.now() - startTime;

  if (user) {
    console.log(`\n✅ ទទួលបាន Dashboard Data ពេញលេញក្នុងរយៈពេល ${duration}ms:`);
    console.log(`👤 ឈ្មោះ៖ ${user.name} (@${user.username})`);
    console.log(`📍 អាសយដ្ឋាន៖ ${user.address.street}, ${user.address.city}`);
    console.log(`🏢 ក្រុមហ៊ុន៖ ${user.company.name}`);
    console.log(`📚 ចំនួន Posts សរុប៖ ${posts.length} អត្ថបទ`);
    
    const completedTodos = todos.filter((t) => t.completed).length;
    console.log(`☑️ ចំនួន Todos បញ្ចប់៖ ${completedTodos} / ${todos.length} ការងារ`);
  }
}

// ==========================================
// 3. MAIN EXECUTION & TESTS
// ==========================================
async function main() {
  console.log("==========================================");
  console.log("=== 1. TEST GET SINGLE USER JSON ===");
  console.log("==========================================");
  const user = await fetchUserProfile(1);
  if (user) {
    console.log(`✅ ឈ្មោះ៖ ${user.name}`);
    console.log(`📧 អ៊ីមែល៖ ${user.email}`);
    console.log(`📍 ក្រុង៖ ${user.address.city}`);
  }

  console.log("\n==========================================");
  console.log("=== 2. TEST POST NEW USER JSON ===");
  console.log("==========================================");
  const newUserInput = {
    name: "Chan Veasna",
    username: "veasna_dev",
    email: "veasna@example.com",
    phone: "012-345-678",
    website: "veasna.dev",
    address: { street: "Street 2004", suite: "Apt 1", city: "Phnom Penh", zipcode: "12000" },
    company: { name: "Veasna IT Solutions", catchPhrase: "Innovation & Speed", bs: "web development" },
  };

  const createdUser = await createNewUser(newUserInput);
  if (createdUser) {
    console.log(`🎉 បង្កើត User ជោគជ័យ! Server ID ផ្តល់ជូន៖ #${createdUser.id}`);
    console.log(`👤 ឈ្មោះ៖ ${createdUser.name} (${createdUser.email})`);
  }

  // Run Parallel Dashboard Fetch
  await fetchFullUserDashboard(1);
}

main();
