# ☕ Coffee Collection App

My first React project - a beautiful, responsive coffee product showcase with filtering!

## 🚀 [Live Demo](https://simple-coffee-listing-sigma.vercel.app/)

![Coffee Collection Screenshot](../design/Desktop_1350px.jpg)

## 🎯 Project Purpose

**What**: A coffee product listing application that fetches data from an API, displays coffee products with details like ratings and availability, and allows users to filter between all products and available products.

**Why**: After learning vanilla JavaScript, I wanted to dive into React and modern CSS frameworks. This project let me explore component-based architecture, React hooks, state management, and Tailwind CSS - all essential skills for modern frontend development.

**Learning Goals**:
- Learn React fundamentals (components, props, state)
- Master React hooks (`useState` and `useEffect`)
- Understand component architecture and breakdown
- Work with external APIs and data fetching
- Learn Tailwind CSS utility-first approach
- Practice conditional rendering and filtering logic
- Build a production-ready, responsive application

## 🛠️ Built With

- React 18
- Tailwind CSS
- Vite (build tool)
- Vanilla JavaScript (ES6+)
- Fetch API for data retrieval

## ✨ Features

- ✅ Dynamic data fetching from external JSON API
- ✅ Product filtering (All Products / Available Now)
- ✅ Conditional rendering based on product availability
- ✅ Dynamic star ratings (filled/unfilled based on votes)
- ✅ "Popular" badge for featured products
- ✅ Responsive grid layout (mobile to desktop)
- ✅ Beautiful gradient background with custom styling
- ✅ "Sold out" indicators for unavailable products
- ✅ Vote count display with dynamic messaging
- ✅ Loading state while fetching data

## 💭 Development Journey

### Wins

The biggest win was getting Tailwind CSS to work! Setting it up initially was confusing, but once I got past the configuration hurdles by reading the documentation and getting help from Claude AI, adding utility classes became surprisingly easy and intuitive.

Another major win was my "aha!" moment when Tailwind finally started working - seeing those styles apply instantly without writing custom CSS felt magical. It made me realize how powerful modern development tools can be once you understand them.

### Challenges & Solutions

**Problem**: Breaking down the project into components was confusing at first. I wasn't sure what should be a separate component and how they should communicate with each other.  
**Solution**: I studied the project structure carefully and realized that anything that repeats (like coffee cards) or has a specific purpose (like the header or filter buttons) should be its own component. I learned to think in terms of reusable pieces that accept props.

**Problem**: Understanding `useState` and `useEffect` was challenging. I couldn't wrap my head around when and why to use them.  
**Solution**: I practiced by implementing the filter functionality and data fetching. Seeing `useState` manage the active filter and `useEffect` fetch data on component mount helped me understand their practical purposes. I learned that `useState` is for data that changes, and `useEffect` is for side effects like API calls.

**Problem**: Implementing the filter logic was complicated - figuring out how to filter the coffee data based on availability and update the UI accordingly.  
**Solution**: I worked through it step by step: created state for the active filter, wrote a function to handle filter changes, used a ternary operator to conditionally filter the data, and passed the filtered data to the coffee list component. Breaking it down into smaller steps made it manageable.

**Problem**: Setting up Tailwind CSS in the Vite project was frustrating initially.  
**Solution**: I carefully followed the official Tailwind documentation for Vite setup and asked Claude AI when I got stuck. Learning to read documentation properly was a skill in itself!

### Key Learnings

1. **React Hooks - useState**: I learned that `useState` is how React tracks data that can change. Every time you call the setter function (like `setActiveFilter`), React re-renders the component with the new data. This was a game-changer for understanding how React works!

2. **React Hooks - useEffect**: This was the trickiest concept. I learned that `useEffect` runs after the component renders and is perfect for API calls. The empty dependency array `[]` means it only runs once when the component first loads - perfect for fetching initial data.

3. **Component Architecture**: Breaking down a UI into components is like building with LEGO blocks. Each component does one thing well and can communicate with others through props. The parent component (`App.jsx`) manages the data and state, while child components just display what they're given.

4. **Props**: I learned that props are how React components talk to each other - like passing messages. A parent component can send data down to children, but children can't directly change the parent's data (they need to use callback functions).

5. **Conditional Rendering**: Using ternary operators (`condition ? ifTrue : ifFalse`) and `&&` operators to show/hide elements based on conditions was incredibly useful. Like showing "Popular" only if `popular` is true, or showing a filled star icon only if votes are greater than 0.

6. **Array Methods with React**: The `.map()` method became my best friend for rendering lists of items. It transforms an array of data into an array of React components!

7. **Tailwind CSS**: Once I got past the setup, Tailwind's utility-first approach made styling so much faster than writing custom CSS. Classes like `flex`, `grid`, `gap-6`, and responsive prefixes like `lg:` made building responsive layouts incredibly efficient.

8. **Filter Implementation**: I learned how to use JavaScript's `.filter()` method to create a new array containing only items that match a condition. Combining this with React state created a powerful interactive feature.

### Code I'm Proud Of

```javascript
const filteredCoffees =
  activeFilter === "all"
    ? coffeeData
    : coffeeData.filter((coffee) => coffee.available);
```

**Why this matters**: This single line of code handles the entire filtering logic! It uses a ternary operator to check the active filter. If it's "all", it returns all coffees. Otherwise, it uses the `.filter()` method to return only available coffees. It's clean, readable, and demonstrates how powerful JavaScript array methods can be when combined with React state. Getting this to work was my biggest milestone!

```javascript
useEffect(() => {
  setIsLoading(true);
  fetch("API_URL")
    .then((response) => response.json())
    .then((data) => {
      setCoffeeData(data);
      setIsLoading(false);
    })
    .catch((error) => {
      console.error("Error fetching coffee data:", error);
      setIsLoading(false);
    });
}, []);
```

**Why this matters**: This `useEffect` hook handles the entire data fetching lifecycle. It sets loading to true, fetches the data, updates state when successful, handles errors gracefully, and always sets loading to false. The empty dependency array means this only runs once when the component mounts - exactly what we want for initial data loading. Understanding this pattern opened the door to working with APIs in React.

```javascript
const starSrc = votes > 0 ? "/resources/Star_fill.svg" : "/resources/Star.svg";
const votingSrc = votes === 0 ? 'No rating' : `(${votes} votes)`;
```

**Why this matters**: This shows how to create dynamic content based on data. Using ternary operators to change the star icon and voting text based on the number of votes makes the UI intelligent and user-friendly. It's a small detail that makes a big difference in user experience.

## 📄 What's Next

While this is primarily a practice project, it has inspired me to build a full-fledged e-commerce application using React and Tailwind CSS! Potential features for future projects include:

- [ ] Shopping cart functionality
- [ ] Individual product detail pages
- [ ] Search functionality to find specific coffees
- [ ] Sort options (by price, rating, popularity)
- [ ] User reviews and ratings system
- [ ] Favorites/wishlist feature
- [ ] Multiple view options (grid/list view)
- [ ] Add to cart animations
- [ ] Checkout process
- [ ] User authentication

## 🚦 Run Locally

```bash
# Clone the repository
git clone https://github.com/your-username/coffee-collection.git

# Navigate to folder
cd coffee-collection

# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
# Vite will provide a local URL (usually http://localhost:5173)
```

## 📂 File Structure

```
coffee-collection/
├── public/
│   └── resources/          # Images, icons, and static assets
├── src/
│   ├── components/
│   │   ├── CoffeeCard.jsx  # Individual coffee product card
│   │   ├── CoffeList.jsx   # Grid container for all cards
│   │   ├── FilterButton.jsx # Filter toggle buttons
│   │   └── Header.jsx       # App header and description
│   ├── App.jsx              # Main app component with state
│   ├── App.css              # Component-specific styles
│   ├── index.css            # Global styles with Tailwind
│   └── main.jsx             # React entry point
├── index.html               # HTML template
├── package.json             # Project dependencies
├── tailwind.config.js       # Tailwind configuration
└── vite.config.js           # Vite configuration
```

## 📚 Resources That Helped Me

- [DevChallenges.io](https://devchallenges.io) - For the project challenge and design specifications
- [React Documentation](https://react.dev) - Official React docs for understanding hooks and components
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Essential for setup and learning utility classes
- [Vite Documentation](https://vitejs.dev) - For understanding the build tool
- [Claude AI](https://claude.ai) - For explaining confusing concepts and helping diagnose issues (while I wrote all the code myself!)

## 🤔 Reflections

**Compared to Vanilla JavaScript Projects**: Building with React was initially more challenging because of the new environment and concepts like components, hooks, and state management. However, once I understood how React works, everything became much easier. The component-based approach makes organizing code more intuitive, and hooks like `useState` and `useEffect` handle things that would require much more complex code in vanilla JavaScript.

**What Got Easier**: After the initial learning curve, React's declarative approach made UI updates much simpler. Instead of manually manipulating the DOM, I just update state and React handles the rest. Tailwind also made styling faster - no more switching between HTML and CSS files!

**What's Still Challenging**: Component architecture still requires careful thought - knowing when to split something into a new component versus keeping it together. Also, understanding when to lift state up to parent components and how data should flow through the component tree takes practice. The `useEffect` hook's dependency array is still something I need to think carefully about.

**Am I Ready for More?**: Absolutely! This project proved that I can learn new technologies and build functional applications with them. While I used AI assistance to understand concepts and diagnose issues, I'm proud that I wrote all the code myself and worked through the challenges independently. I'm excited to tackle a full e-commerce application next and continue building my React skills.

---

**First React Project** | DevChallenges.io | December 2024

*Made with ❤️ and lots of learning by Akinzomedia*

---

## 🙏 Acknowledgments

Special thanks to:
- **DevChallenges.io** for creating engaging frontend challenges
- **Claude AI** for patiently explaining React concepts and helping me understand what I was doing wrong (without writing the code for me!)
- **The React and Tailwind communities** for excellent documentation

*Note: While I received assistance understanding concepts, all code in this project was written by me. AI was used as a learning tool and debugging assistant, not as a code generator.*
