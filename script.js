// Chatbot functionality
function openChatbot() {
    document.getElementById('chatbotModal').style.display = 'flex';
    document.getElementById('userInput').focus();
}

function closeChatbot() {
    document.getElementById('chatbotModal').style.display = 'none';
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    
    if (message === '') return;
    
    // Add user message to chat
    addMessage(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate bot response after a delay
    setTimeout(() => {
        hideTypingIndicator();
        const botResponse = generateBotResponse(message);
        addMessage(botResponse, 'bot');
    }, 1500);
}

function addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    if (sender === 'bot') {
        messageDiv.innerHTML = `
            <div class="bot-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-bubble">${text}</div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-bubble">${text}</div>
        `;
    }
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    document.getElementById('typingIndicator').style.display = 'flex';
    const messagesContainer = document.getElementById('chatMessages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    document.getElementById('typingIndicator').style.display = 'none';
}

function generateBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Enhanced response system with more comprehensive answers
    if (message.includes('hello') || message.includes('hi') || message.includes('namaste')) {
        return "🙏 Namaste! Welcome to Jharkhand Tourism! How can I help you explore the beauty of Jharkhand today?";
    }
    
    if (message.includes('waterfall') || message.includes('falls')) {
        return "🏞️ Jharkhand has stunning waterfalls! <strong>Hundru Falls</strong> (98m high) is the most famous, along with <strong>Jonha Falls</strong> (Gautamdhara) and <strong>Dassam Falls</strong>. Best time to visit is during monsoon and post-monsoon (July-December). Would you like directions to any of these?";
    }
    
    if (message.includes('temple') || message.includes('religious')) {
        return "🛕 Popular temples in Jharkhand include:<br>• <strong>Rajrappa Temple</strong> - Dedicated to Goddess Chinnamasta<br>• <strong>Maluti Temples</strong> - 72 ancient terracotta temples<br>• <strong>Baidyanath Temple</strong> - One of the 12 Jyotirlingas<br>• <strong>Jagannath Temple</strong> in Ranchi<br><br>Each has unique architecture and spiritual significance!";
    }
    
    if (message.includes('culture') || message.includes('tribal') || message.includes('festival')) {
        return "🎭 Jharkhand's rich tribal culture includes:<br>• <strong>Sarhul Festival</strong> - Spring celebration<br>• <strong>Karma Festival</strong> - Harvest celebration<br>• <strong>Sohrai Art</strong> - Traditional wall paintings<br>• <strong>Folk Music & Dance</strong> - Jhumair, Domkach, Lahasua<br><br>The state has 32 tribal communities, each with unique traditions!";
    }
    
    if (message.includes('food') || message.includes('cuisine') || message.includes('eat')) {
        return "🍽️ Must-try Jharkhand cuisine:<br>• <strong>Litti Chokha</strong> - Roasted wheat balls with spiced vegetables<br>• <strong>Dhuska</strong> - Fried rice pancakes<br>• <strong>Chilka Roti</strong> - Rice flour flatbread<br>• <strong>Handia</strong> - Traditional rice beer<br>• <strong>Rugra</strong> - Wild mushroom curry<br><br>Local ingredients and tribal cooking methods make it unique!";
    }
    
    if (message.includes('best time') || message.includes('when to visit') || message.includes('season')||message.includes('time')) {
        return "🌤️ <strong>Best time to visit Jharkhand:</strong><br>• <strong>October to March</strong> - Pleasant weather (15-25°C)<br>• <strong>April to June</strong> - Hot (25-42°C) but good for hill stations<br>• <strong>July to September</strong> - Monsoon, perfect for waterfalls<br><br>For festivals: Sarhul (March-April), Karma (August-September)";
    }
    
    if (message.includes('transport') || message.includes('how to reach') || message.includes('travel')) {
        return "🚗 <strong>Getting around Jharkhand:</strong><br>• <strong>Air:</strong> Ranchi Airport (Birsa Munda)<br>• <strong>Rail:</strong> Well connected via Ranchi, Dhanbad, Jamshedpur<br>• <strong>Road:</strong> State buses, private taxis, car rentals<br>• <strong>Local:</strong> Auto-rickshaws, cycle-rickshaws<br><br>Hiring a local guide is recommended for remote tribal areas!";
    }
    
    if (message.includes('wildlife') || message.includes('national park') || message.includes('animal')|| message.includes('parks')) {
        return "🐅 <strong>Jharkhand Wildlife:</strong><br>• <strong>Betla National Park</strong> - Tigers, elephants, deer<br>• <strong>Dalma Wildlife Sanctuary</strong> - Elephants, bears<br>• <strong>Hazaribagh National Park</strong> - Tigers, leopards<br>• <strong>Palamau Tiger Reserve</strong> - Tigers, wild boars<br><br>Best time for wildlife viewing: November to May!";
    }
    
    if (message.includes('adventure') || message.includes('trekking') || message.includes('rock climbing')||message.includes('rocks')) {
        return "🧗‍♂️ <strong>Adventure Activities:</strong><br>• <strong>Trekking:</strong> Netarhat, Dalma Hills, Parasnath Hill<br>• <strong>Rock Climbing:</strong> Ranchi Rock Garden, McCluskieganj<br>• <strong>River Rafting:</strong> Subarnarekha River<br>• <strong>Paragliding:</strong> Netarhat plateau<br><br>Always go with certified guides for safety!";
    }
    
    if (message.includes('stay') || message.includes('hotel') || message.includes('accommodation')||message.includes('rooms')) {
        return "🏨 <strong>Accommodation Options:</strong><br>• <strong>Luxury:</strong> Radisson Blu (Ranchi), Hotel Capitol Hill<br>• <strong>Mid-range:</strong> Jharkhand Tourism hotels, local guest houses<br>• <strong>Budget:</strong> Forest rest houses, tribal homestays<br>• <strong>Eco-stays:</strong> Nature camps in Betla, Netarhat<br><br>Book in advance during festival seasons!";
    }
    
    if (message.includes('cost') || message.includes('budget') || message.includes('price')) {
        return "💰 <strong>Approximate Budget (per person):</strong><br>• <strong>Budget Trip:</strong> ₹1,000-2,000 per day<br>• <strong>Mid-range:</strong> ₹2,500-4,000 per day<br>• <strong>Luxury:</strong> ₹5,000+ per day<br><br>Includes accommodation, meals, and local transport. Entry fees for parks: ₹20-100.";
    }
    
    if (message.includes('shopping') || message.includes('handicraft') || message.includes('souvenir')) {
        return "🛍️ <strong>Shopping & Handicrafts:</strong><br>• <strong>Tribal Art:</strong> Sohrai paintings, Dokra metal crafts<br>• <strong>Textiles:</strong> Tussar silk, tribal fabrics<br>• <strong>Bamboo Crafts:</strong> Baskets, decorative items<br>• <strong>Where to shop:</strong> Main Road Ranchi, Firayalal Chowk<br><br>Support local artisans by buying authentic tribal crafts!";
    }
    
    if (message.includes('netarhat')) {
        return "🌄 <strong>Netarhat - Queen of Chotanagpur:</strong><br>• Altitude: 1,128 meters<br>• Famous for sunrise and sunset views<br>• Dense Sal forests and cool climate<br>• Magnolia Point and Koel View Point<br>• Best time: October to March<br><br>Perfect for nature lovers and photographers!";
    }
    
    if (message.includes('ranchi')) {
        return "🏙️ <strong>Ranchi Highlights:</strong><br>• <strong>Rock Garden:</strong> Kanke Dam area<br>• <strong>Tagore Hill:</strong> Scenic hilltop<br>• <strong>Jagannath Temple:</strong> Replica of Puri temple<br>• <strong>Birsa Zoological Park:</strong> Wildlife viewing<br>• <strong>Hatia:</strong> Adventure sports<br><br>Capital city with modern amenities and natural beauty!";
    }
    
    if (message.includes('thank you') || message.includes('thanks')) {
        return "🙏 You're most welcome! I'm here to help you discover the amazing beauty of Jharkhand. Feel free to ask about any specific places, activities, or travel tips. Have a wonderful journey! 🌟";
    }
    
    if (message.includes('bye') || message.includes('goodbye')) {
        return "👋 Safe travels and enjoy exploring the incredible beauty of Jharkhand! Come back anytime for more travel tips. Dhanyawad (Thank you)! 🙏";
    }
    
    // Default response for unrecognized queries
    return "I'd be happy to help you explore Jharkhand! 🌟 I can provide information about:<br><br>🏞️ <strong>Places:</strong> Waterfalls, temples, national parks<br>🎭 <strong>Culture:</strong> Festivals, art, music<br>🍽️ <strong>Food:</strong> Local cuisine and specialties<br>🚗 <strong>Travel:</strong> Transportation and accommodation<br>⭐ <strong>Activities:</strong> Adventure sports and sightseeing<br><br>What would you like to know about?";
}
        // Map location function - centralized for all attractions
        function openLocationMap(url) {
            window.open(url, "_blank");
        }

        // Feedback form submission handler
        function handleFeedbackSubmit(event) {
            event.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const suggestions = document.getElementById('suggestions').value;
            
            // Show thank you alert
            alert('Thank you for your feedback!');
            
            // Reset form
            document.getElementById('feedbackForm').reset();
        }

        // Animation on scroll
        document.addEventListener('DOMContentLoaded', function() {
            const animatedElements = document.querySelectorAll('.animate');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = 1;
                    }
                });
            }, { threshold: 0.1 });
            
            animatedElements.forEach(element => {
                element.style.opacity = 0;
                element.style.transition = 'opacity 0.8s ease';
                observer.observe(element);
            });
            
            // Filter functionality for attractions
            const filterButtons = document.querySelectorAll('.filter-btn');
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    button.classList.add('active');
                    
                    const filter = button.getAttribute('data-filter');
                    
                    galleryItems.forEach(item => {
                        if (filter === 'all' || item.classList.contains(filter)) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });
            
            // Modal functionality
            const modal = document.getElementById('imageModal');
            const modalImage = document.getElementById('modalImage');
            const closeModal = document.querySelector('.modal-close');
            
            galleryItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    // Prevent modal from opening if map button is clicked
                    if (e.target.classList.contains('attraction-btn') || e.target.closest('.attraction-btn')) {
                        return;
                    }
                    
                    const imgSrc = item.querySelector('img').src;
                    const imgAlt = item.querySelector('img').alt;
                    modalImage.src = imgSrc;
                    modalImage.alt = imgAlt;
                    modal.style.display = 'flex';
                });
            });
            
            closeModal.addEventListener('click', () => {
                modal.style.display = 'none';
            });
            
            window.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
            
            // Smooth scrolling for navigation links
            document.querySelectorAll('nav a, .btn[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });
        function openVideo(videoUrl) {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoFrame');
    
    // Add autoplay parameter to the URL
    const autoplayUrl = videoUrl + '?autoplay=1&rel=0&modestbranding=1';
    
    iframe.src = autoplayUrl;
    modal.style.display = 'flex';
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

function closeVideo() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoFrame');
    
    modal.style.display = 'none';
    iframe.src = ''; // Stop the video by clearing the src
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}

// Close video modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('videoModal');
    if (e.target === modal) {
        closeVideo();
    }
});

// Close video modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('videoModal');
        if (modal.style.display === 'flex') {
            closeVideo();
        }
    }
});