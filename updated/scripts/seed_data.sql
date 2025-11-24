-- Seed Sample Data for TailCity

-- Insert sample products for the shop
INSERT INTO products (name, category, price, description, image, stock) VALUES
('Premium Dog Food - 5kg', 'Food', 2500.00, 'High-quality dry dog food with all essential nutrients', '/dog-food-variety.png', 50),
('Cat Food - 2kg', 'Food', 1200.00, 'Specially formulated cat food for feline health', '/cat-food.png', 40),
('Cozy Dog Bed', 'Bedding', 3500.00, 'Comfortable orthopedic pet bed for small to medium dogs', '/cozy-dog-bed.png', 30),
('Assorted Cat Toys Bundle', 'Toys', 1800.00, 'Set of 5 interactive cat toys for play and exercise', '/assorted-cat-toys.png', 60),
('Pet Leash - Adjustable', 'Accessories', 800.00, 'Durable and comfortable adjustable pet leash', '/pet-leash.jpg', 100),
('Pet Collar - Leather', 'Accessories', 1500.00, 'Premium leather collar for cats and small dogs', '/pet-collar.png', 45),
('Pet Water Bowl', 'Accessories', 600.00, 'Stainless steel water bowl with anti-slip base', '/water-bowl.png', 80),
('Pet Grooming Brush', 'Grooming', 900.00, 'Professional pet grooming brush for all coat types', '/brush.png', 55),
('Dog Shampoo - 500ml', 'Grooming', 1100.00, 'Gentle and effective dog shampoo for sensitive skin', '/shampoo.png', 40),
('Pet Training Treats - 200g', 'Food', 950.00, 'Healthy training treats for dog and puppy training', '/treats.png', 70);

-- Insert sample pets for adoption
INSERT INTO pets (name, breed, category, age, gender, price, image, location, description, seller_id, status, rating, reviews) VALUES
('Bella', 'Golden Retriever', 'Dogs', '2 years', 'Female', 50000.00, '/happy-pets-together.jpg', 'Karachi, Gulshan', 'Friendly and energetic golden retriever, great with families', 1, 'active', 4.8, 12),
('Max', 'German Shepherd', 'Dogs', '1.5 years', 'Male', 45000.00, '/cute-puppy-playing.jpg', 'Lahore, DHA', 'Intelligent and loyal German Shepherd, well-trained', 1, 'active', 4.9, 15),
('Whiskers', 'Persian Cat', 'Cats', '3 years', 'Female', 20000.00, '/cat.jpg', 'Islamabad, F-7', 'Beautiful and calm Persian cat, loves cuddles', 2, 'active', 4.7, 8),
('Charlie', 'Beagle', 'Dogs', '2 years', 'Male', 35000.00, '/beagle.jpg', 'Karachi, Clifton', 'Playful and affectionate beagle puppy', 1, 'active', 4.6, 10),
('Luna', 'Siamese Cat', 'Cats', '1.5 years', 'Female', 15000.00, '/siamese.jpg', 'Lahore, Cantt', 'Vocal and social Siamese cat, very interactive', 2, 'active', 4.8, 14),
('Rocky', 'Bulldog', 'Dogs', '3 years', 'Male', 55000.00, '/bulldog.jpg', 'Islamabad, Bahria', 'Strong and protective bulldog, excellent companion', 1, 'active', 4.9, 18),
('Daisy', 'Cocker Spaniel', 'Dogs', '1 year', 'Female', 40000.00, '/spaniel.jpg', 'Karachi, Zamzama', 'Sweet and energetic spaniel, loves outdoor activities', 1, 'active', 4.7, 11),
('Mittens', 'Tabby Cat', 'Cats', '2 years', 'Male', 12000.00, '/tabby.jpg', 'Lahore, Model Town', 'Playful tabby with adorable markings, good with kids', 2, 'active', 4.5, 9);

-- Insert sample services
INSERT INTO services (name, category, description, price, provider_id, status) VALUES
('Happy Paws Daycare - Daily', 'daycare', 'Full day pet daycare with play area, meals, and supervision', 1500.00, 1, 'active'),
('Pawsitive Vibes Lodge', 'daycare', 'Premium daycare with swimming pool, grooming, and vet care', 1800.00, 1, 'active'),
('Furry Friends Luxury', 'daycare', 'Luxury daycare with spa services and premium meals', 2000.00, 1, 'active'),
('Tail Waggers Club', 'daycare', 'Budget-friendly daycare with social play and clean facilities', 1200.00, 1, 'active'),
('Professional Pet Grooming - Full Package', 'grooming', 'Complete grooming with bath, haircut, nail trim, and styling', 4500.00, 2, 'active'),
('Luxury Spa Treatment', 'grooming', 'Aromatherapy bath, deep conditioning, massage, and premium styling', 6500.00, 2, 'active'),
('Hair Trim & Styling', 'grooming', 'Professional haircut and styling for breed-specific cuts', 2500.00, 2, 'active'),
('Bath & Blow Dry', 'grooming', 'Premium bath with shampoo, conditioner, and blow dry', 2000.00, 2, 'active'),
('Dog Walking - 30 Minutes', 'walking', 'Quick neighborhood walk with light exercise', 500.00, 3, 'active'),
('Dog Walking - 1 Hour', 'walking', 'Extended walk with park visit and playtime', 900.00, 3, 'active'),
('Daily Walking Package - Monthly', 'walking', 'Daily 30-minute walks with same walker', 12000.00, 3, 'active'),
('Group Social Walks', 'walking', 'Group walks with other pets for socialization', 600.00, 3, 'active');
