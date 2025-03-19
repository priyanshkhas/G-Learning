// Generate a basic insight based on data


// Based on month
const zodiacSigns = [
    "Aries", 
    "Taurus", 
    "Gemini", 
    "Cancer", 
    "Leo", 
    "Virgo", 
    "Libra", 
    "Scorpio", 
    "Sagittarius", 
    "Capricorn", 
    "Aquarius", 
    "Pisces"
  ];
  
  // based on date
  const compliments = [
    "You have a great sense of humor!",
    "Your positivity is contagious.",
    "You light up the room.",
    "You're an amazing problem solver.",
    "Your creativity is inspiring.",
    "You bring out the best in people.",
    "You have a heart of gold.",
    "You're a great listener.",
    "Your kindness makes the world better.",
    "You have a fantastic work ethic.",
    "You always know how to make people smile.",
    "Your determination is admirable.",
    "You're a natural leader.",
    "You have a brilliant mind.",
    "Your enthusiasm is infectious.",
    "You have a great eye for detail.",
    "Your confidence is inspiring.",
    "You're incredibly talented.",
    "You make difficult things look easy.",
    "Your patience is a virtue.",
    "You have a wonderful personality.",
    "You're a fantastic friend.",
    "You're always willing to help others.",
    "Your style is amazing.",
    "You radiate positivity.",
    "You have a way with words.",
    "You're a great motivator.",
    "You handle challenges gracefully.",
    "Your laughter is pure joy.",
    "You're wise beyond your years.",
    "You're capable of achieving anything."
  ];
  
  // size 20
  const victimCardCompliments = [
    "Wow, you're so lucky, things always seem to work out for you!",
    "I wish I had your confidence... I could never pull that off.",
    "Must be nice to have everything go your way!",
    "You always get noticed, while people like me just blend in.",
    "You're so naturally gifted... some of us have to actually try.",
    "I admire how effortlessly things come to you.",
    "It must be amazing to never have to struggle like the rest of us.",
    "I love how people just gravitate towards you, I wish I had that effect.",
    "You're so good at this, I should probably just give up.",
    "I could never be as strong as you, life is just easier for some people.",
    "I don't know how you do it, some of us just aren't that lucky.",
    "You're so perfect, it makes the rest of us look bad!",
    "I guess not everyone can be as naturally talented as you.",
    "It must be so nice to always have people supporting you.",
    "You're so good at everything, I feel like I don't even belong here."
  ];
  
  //size 30
  const recommendations = [
    "Feed a stray dog or cat.",
    "Plant a tree and take care of it.",
    "Drink more water and stay hydrated.",
    "Practice gratitude daily.",
    "Read a book for at least 15 minutes a day.",
    "Take a short walk in nature.",
    "Help an elderly person with their groceries.",
    "Donate clothes you no longer wear.",
    "Smile at a stranger—it might make their day.",
    "Start a journal to reflect on your thoughts.",
    "Reduce screen time before bed for better sleep.",
    "Learn a new skill or hobby.",
    "Avoid gossip and spread positivity instead.",
    "Compliment someone genuinely.",
    "Try meditation for mental peace.",
    "Reduce plastic use to help the environment.",
    "Volunteer at a local charity or shelter.",
    "Call a loved one just to check on them.",
    "Practice deep breathing exercises daily.",
    "Cook a homemade meal instead of ordering out.",
    "Write down your goals and take small steps daily.",
    "Limit junk food and eat more fresh fruits & vegetables.",
    "Wake up early and enjoy the sunrise.",
    "Spend quality time with family and friends.",
    "Listen to calming music to reduce stress.",
    "Avoid negativity and focus on personal growth.",
    "Give someone a genuine hug—it boosts happiness.",
    "Save a small amount of money each month.",
    "Be kind to yourself and practice self-love.",
    "Reduce unnecessary social media usage and be present."
  ];
  
  
  //size =30
  const predictions = [
    "You will become a crorepati within the next 5 years!",
    "A surprise job opportunity will change your life soon.",
    "You will travel to your dream destination next year.",
    "A hidden talent of yours will make you famous.",
    "You will buy your dream house sooner than expected.",
    "An unexpected financial gain is coming your way.",
    "You will meet someone who will change your life forever.",
    "Your hard work will pay off, and success will follow.",
    "A lucky break in your career will happen next month.",
    "You will start your own business and it will thrive.",
    "Love and happiness are on the horizon for you.",
    "You will become a social media sensation soon!",
    "An old friend will reconnect and bring great opportunities.",
    "You will receive a life-changing piece of advice soon.",
    "Your investments will double in the coming years.",
    "A new skill you learn will lead to unexpected success.",
    "You will be the first in your family to achieve something big.",
    "A major life transformation is waiting for you this year.",
    "You will soon discover your true passion and pursue it.",
    "A dream you thought was impossible will soon come true.",
    "You will make a decision soon that will change your destiny.",
    "Your dedication will make you a millionaire before 40!",
    "You will get an unexpected gift that brings immense joy.",
    "You are about to experience the happiest moment of your life.",
    "Your name will be known far and wide for something amazing.",
    "You will soon be featured in the news for your achievements.",
    "A chance encounter will bring love and adventure into your life.",
    "You will receive an offer you cannot refuse very soon.",
    "Your biggest wish will come true when you least expect it.",
    "You are destined for greatness—just wait and see!"
  ];


  const form = document.getElementById('astroForm');

  form.addEventListener('submit',(event)=>{
    event.preventDefault();

    const Name = document.getElementById('name').value;
    const SurName=document.getElementById('surname').value;
    const Month = Number(document.getElementById('month').value);
    const Day=Number(document.getElementById('date').value);
    const Year=Number(document.getElementById('year').value);
    //console.log(Name , SurName ,Day ,Month ,Year);

    const result = document.getElementById("result");

    const first_message = `Hello ${Name}  ${SurName}` ;
    const second_message = `Your Zodiac sign is ${zodiacSigns[Month-1]}.`
    const third_message =compliments[Day-1];

    let index=Math.floor(Math.random()*20);
    const fourth_message=victimCardCompliments[index];

    index = (Name.length * SurName.length * Year) % 30;
    const fifth_message = recommendations[index];
      

    index = (Day*Month*Year)%20;
    const sixth_message =predictions[index];

    result.innerText = `${first_message}  ${second_message}  ${third_message}  ${fourth_message} ${fifth_message} ${sixth_message}`;


  })
  
  
  
  
  