// Popup script for SocialPost Assistant

document.addEventListener('DOMContentLoaded', function() {
  // Tab switching functionality
  const tabs = document.querySelectorAll('.tab');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');
      
      // Remove active class from all tabs and contents
      tabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      // Add active class to clicked tab and corresponding content
      this.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });
  
  // Load statistics from storage
  loadStatistics();
  
  // Generate Template button
  document.getElementById('generateTemplate').addEventListener('click', function() {
    generateRandomTemplate();
  });
  
  // Template item clicks
  document.querySelectorAll('.template-item').forEach(item => {
    item.addEventListener('click', function() {
      const templateType = this.getAttribute('data-template');
      insertTemplate(templateType);
    });
  });
  
  // Refresh Tips button
  document.getElementById('refreshTips').addEventListener('click', function() {
    showAdditionalTips();
  });
  
  // Reset Stats button
  document.getElementById('resetStats').addEventListener('click', function() {
    resetStatistics();
  });
});

// Post templates database
const templates = {
  achievement: {
    title: 'Achievement Post',
    content: `🎉 Excited to share that [describe your achievement]!

This milestone represents [time/effort] of hard work, learning, and perseverance. I'm grateful for [mention supporters/team/mentors].

Key takeaways from this journey:
✅ [Lesson 1]
✅ [Lesson 2]
✅ [Lesson 3]

To anyone working towards similar goals: keep pushing forward. Every small step counts!

#achievement #growth #milestone #grateful`
  },
  insight: {
    title: 'Industry Insight',
    content: `💡 Here's something interesting I've learned about [industry/topic]:

[Share your unique insight or observation in 2-3 sentences]

What surprised me most was [specific detail]. This challenges the common belief that [traditional view].

Why does this matter?
→ [Impact point 1]
→ [Impact point 2]
→ [Impact point 3]

I'd love to hear your thoughts. Have you experienced something similar?

#industryinsights #thoughtleadership #learning #[yourindustry]`
  },
  question: {
    title: 'Engagement Question',
    content: `❓ Quick question for my network:

[Ask a thought-provoking question related to your industry]

I'm curious because [brief context why this matters].

Drop your thoughts in the comments! 👇

#discussion #community #learning #[topic]`
  },
  story: {
    title: 'Personal Story',
    content: `📖 A lesson I learned the hard way:

[Start with a hook - describe a challenging situation]

At first, I [describe initial approach/mistake]. But then I realized [key realization].

Here's what I did differently:
1️⃣ [Action 1]
2️⃣ [Action 2]
3️⃣ [Action 3]

The result? [Positive outcome]

Remember: [Key takeaway/moral of the story]

What's a lesson you've learned recently?

#storytelling #growth #lessons #authenticity`
  },
  tip: {
    title: 'Quick Tip',
    content: `✅ Quick tip for [target audience]:

[State the tip clearly and concisely]

Why this works:
• [Reason 1]
• [Reason 2]
• [Reason 3]

Try it out and let me know how it goes!

Save this for later 📌

#tips #productivity #advice #[topic]`
  }
};

// Generate random template
function generateRandomTemplate() {
  const templateTypes = Object.keys(templates);
  const randomType = templateTypes[Math.floor(Math.random() * templateTypes.length)];
  insertTemplate(randomType);
}

// Insert template into active social media post composer
function insertTemplate(templateType) {
  const template = templates[templateType];
  
  // Send message to content script to insert template
  chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'insertText',
        text: template.content
      }, function(response) {
        if (chrome.runtime.lastError) {
          // Fallback: copy to clipboard
          navigator.clipboard.writeText(template.content).then(() => {
            alert('Template copied to clipboard! Navigate to your post composer and paste it.');
          });
        } else {
          alert(`${template.title} inserted successfully!`);
        }
      });
    }
  });
  
  // Update statistics
  updateStatistics('templateUsed');
}

// Additional tips database
const additionalTips = [
  { title: 'Comment Strategy', text: 'Leave thoughtful comments on 5-10 posts daily in your niche. Quality over quantity builds genuine connections.' },
  { title: 'Content Repurposing', text: 'Turn one long-form post into multiple pieces: a thread, carousel, short video, and infographic for maximum reach.' },
  { title: 'Networking', text: 'Send personalized connection requests mentioning specific details from their profile. Generic requests get ignored.' },
  { title: 'Analytics Review', text: 'Check your post analytics weekly. Double down on content types that perform best with your audience.' },
  { title: 'Engagement Pods', text: 'Avoid engagement pods. Authentic growth comes from real interactions, not artificial inflation.' },
  { title: 'Video Content', text: 'Native videos get 5x more engagement than text posts. Try sharing quick tips or behind-the-scenes content.' },
  { title: 'Consistency', text: 'Posting consistently beats posting perfectly. Set a realistic schedule and stick to it.' },
  { title: 'Profile Views', text: 'Engage with content from people you want to connect with. They\'ll likely check out your profile.' }
];

let tipsShown = 5;

// Show additional tips
function showAdditionalTips() {
  const tipsList = document.getElementById('tipsList');
  
  if (tipsShown < additionalTips.length) {
    const nextTip = additionalTips[tipsShown];
    const tipBox = document.createElement('div');
    tipBox.className = 'tip-box';
    tipBox.innerHTML = `<p><strong>${nextTip.title}:</strong> ${nextTip.text}</p>`;
    tipsList.appendChild(tipBox);
    tipsShown++;
    
    if (tipsShown >= additionalTips.length) {
      document.getElementById('refreshTips').textContent = 'All Tips Shown';
      document.getElementById('refreshTips').disabled = true;
    }
  }
}

// Statistics management
function loadStatistics() {
  chrome.storage.local.get(['postsCount', 'engagementCount'], function(result) {
    const postsCount = result.postsCount || 0;
    const engagementCount = result.engagementCount || 0;
    
    document.getElementById('postsCount').textContent = postsCount;
    document.getElementById('engagementCount').textContent = engagementCount;
  });
}

function updateStatistics(action) {
  chrome.storage.local.get(['postsCount', 'engagementCount'], function(result) {
    let postsCount = result.postsCount || 0;
    let engagementCount = result.engagementCount || 0;
    
    if (action === 'templateUsed') {
      postsCount++;
      engagementCount += Math.floor(Math.random() * 50) + 10; // Simulated engagement
    }
    
    chrome.storage.local.set({
      postsCount: postsCount,
      engagementCount: engagementCount
    }, function() {
      document.getElementById('postsCount').textContent = postsCount;
      document.getElementById('engagementCount').textContent = engagementCount;
    });
  });
}

function resetStatistics() {
  if (confirm('Are you sure you want to reset all statistics?')) {
    chrome.storage.local.set({
      postsCount: 0,
      engagementCount: 0
    }, function() {
      document.getElementById('postsCount').textContent = '0';
      document.getElementById('engagementCount').textContent = '0';
    });
  }
}
