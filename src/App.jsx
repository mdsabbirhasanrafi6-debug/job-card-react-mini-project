import Card from "./components/Card.jsx";

const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/master/pass/google-logo.jpg",
      companyName: "Google",
      datePosted: "7 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8TEuGMdNjDr9EH9rw3hU4FeAJo0JONnVQLg&s",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60/hr",
      location: "Cupertino, USA",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNbpIfA-_GwTVZBVlpCvdIcLVOsCxn4BmqHA&s",
      companyName: "Meta",
      datePosted: "10 days ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hr",
      location: "Menlo Park, USA",
    },
    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/previews/019/136/322/non_2x/amazon-logo-amazon-icon-free-free-vector.jpg",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQ4AAACUCAMAAABV5TcGAAAAdVBMVEUQEBCwBg/lCRMAERCBChB8DBG3BRAAEBGsBhBDDg9IDhCiBxCtBg7oCROVCA/ZChPyCRUKEBCNBA6bBQ8+Dg+oCBEVEBHBCRKFAw3TBhNuDRE6Dw9oCA7MBhJ0DhLgChUlDxAdDxEwEBFTDhA0Dw9eDhAqDxDR+sj4AAADoElEQVR4nO2c7W7iMBBFkzjBATtOYmPiwgJtKX3/R9wQaJvJfvxZaVfae4+qVioVqo/mOmM7JMsIIYQQQgghhBBCCCGEEEIIIYQQQgghhJA/Qymtp6/x2/hDzV8R6H/3P/49VCraGU/7z1HrgxN8Q/Chqq6Z0Zld/3hFr/PVnFL99o3+D3T11BRfNMfNRxHodZ3PqSCqo1wJHc3plzoQqkOV9jzTUXTx+ZEWUB2rQZTHef0YNqqO2Ijy+JgjYHXIyXR4uacFVUe9mExf7+UBqyPKydTfxw2rwxxFebRqSguqjtzkcjJdT2mB1RFjO/fRxWngsDrqINNyntICq8O6vBBpmRavsDpyY1rZetxGjquj9jItxbPC1mFFWgqPrSO4H9OCqyOP6Tgvjqa9aGQdtTMyLUFB6zCpLZp5Wl56va0tqI7cJLmsbfdKbyOsjui9WLc0AVtHWOyoD1t9MBFVhzWpluuWkzoEay2mjjy6qhPrlpAdQkTWsTx/enWwOux4qQ2yPE7vzkRUHda4UjRiXdz6gKojtzEkef7UXlKIMx9QOsZLrXdyy7RMwcDqqI1Pi9YjibRA6bA2uiR31Bvvg/lat0DpmCaPUIgddZvcrDGF0+EXe4Rt6WZpAdNhTZCNetF5D6sjv+kI5/mmRzOUs7Sg6YjBedl6NNVYHqg6bBjTIjrTZuzcP9MCp8MEH+SO+nFMS42pY0pLJdJSFONkCqtjLI/KnUV52ASr43ZtKS/HZVoirI7apFfZepyD/5g84HTclnFvJ5GWYvWZFjgdto7+oBZ7hCWsjnzUsdVBpiX6R+eBp8Nat1Yb2YkN6TF5AOrIw1preW15cgFahyplJzamBVRHPupQ/a6TafHGAuvI9NCJtARXo+owG52pvSyPiK2jz4plWpB1ZCqK8mhdgNahNzIttbPIOvr3xbJ2mjxgdWQ7L8qjcAZah77I47jcYes4LO4j9NA6Ml3KW19ukwewDnVd3KPuoHX077WcTD20jjEt4jC/iXEFrWO5ox6gq6Pv5SfzC2wdmark+dOqRnmcyU916O1ij9BA6+j1Ii3YYcn04vzpeEKoDn3X8Xj60xA/dfTZU3enmbS0GNWRhuH2sXNfVvvr5bJ++XhOVqY31+u+SqFeHc/NaMVBVMfl+va8241X1v72VLm+n72kH7/Z7V7eNqcrgo7sNuD+t3/RT6owHrJHCCGEEEIIIYQQQgghhBBCCCGEEEIIIeQv8B1hQkT85pTvqAAAAABJRU5ErkJggg==",
      companyName: "Netflix",
      datePosted: "1 week ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$80/hr",
      location: "Los Angeles, USA",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0LnDYBaUFCBj2hvQqKZkCwjCZZFXalvd3OA&s",
      companyName: "Microsoft",
      datePosted: "6 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$50/hr",
      location: "Seattle, USA",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRti0XlovXLlKaglLjYQxjJcQwkCZK1C6uNjA&s",
      companyName: "Tesla",
      datePosted: "2 days ago",
      post: "Embedded Systems Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$65/hr",
      location: "Austin, USA",
    },
    {
      brandLogo:
        "https://thumbs.dreamstime.com/b/logo-icon-vector-logos-icons-set-social-media-flat-banner-vectors-svg-eps-jpg-jpeg-paper-texture-glossy-emblem-wallpaper-210442000.jpg",
      companyName: "Spotify",
      datePosted: "4 days ago",
      post: "Backend Developer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$48/hr",
      location: "Stockholm, Sweden",
    },
    {
      brandLogo:
        "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/24760594/Adobe_wordmark.jpg?quality=90&strip=all&crop=7.8125,0,84.375,100",
      companyName: "Adobe",
      datePosted: "3 weeks ago",
      post: "UI/UX Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$75/hr",
      location: "San Jose, USA",
    },
    {
      brandLogo: "https://thumbs.dreamstime.com/z/web-183282931.jpg",
      companyName: "Uber",
      datePosted: "8 days ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$58/hr",
      location: "San Francisco, USA",
    },
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png",
      companyName: "Youtube",
      datePosted: "4 days ago",
      post: "SEO",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$40/hr",
      location: "Florida, USA",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/DIks2Pgq-EmeOn_ma2tywF2ZhCMOflxT7OP4LJrIIco/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/ZG93bmxvYWQub3Jn/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDE2/LzEwL2FpcmJuYi1s/b2dvLTAucG5n",
      companyName: "airbnb",
      datePosted: "12 days ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$60/hr",
      location: "San Francisco, California, USA",
    },
  ];
  return (
    <div className="parent">
      {jobOpenings.map((e, idx) => {
        console.log(idx);
        return (
          <div key={idx}>
            <Card
              brandLogo={e.brandLogo}
              companyName={e.companyName}
              datePosted={e.datePosted}
              post={e.post}
              tag1={e.tag1}
              tag2={e.tag2}
              pay={e.pay}
              location={e.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
