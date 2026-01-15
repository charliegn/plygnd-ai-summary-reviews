-- Bootstrap script to insert sample products and reviews into the database
  -- Using the Primsa schema, generate a completely sql script to populate the products and reviews
  -- tables in MySQL database based on the schema above
  -- • Create 5 products.
  -- • For each products, insert 5 realistic customer reviews.
  -- • Make sue ear review is long and tailored to the product type.
  -- • Output only the SQL script. No comments or explanations.

INSERT INTO products (id, name, description, price, createdAt, updatedAt) VALUES
(1, 'Wireless Noise-Canceling Headphones', 'Over-ear Bluetooth headphones with active noise cancellation and long battery life.', 199.99, NOW(), NOW()),
(2, 'Smart Fitness Watch', 'Water-resistant fitness smartwatch with heart rate, sleep tracking, and GPS.', 149.99, NOW(), NOW()),
(3, 'Automatic Espresso Machine', 'Fully automatic espresso machine with built-in grinder and milk frother.', 649.00, NOW(), NOW()),
(4, 'Ergonomic Office Chair', 'Adjustable ergonomic chair designed for long hours of desk work.', 329.50, NOW(), NOW()),
(5, '4K Ultra HD Streaming Camera', 'High-quality 4K camera designed for streaming, conferencing, and content creation.', 179.00, NOW(), NOW());

INSERT INTO reviews (author, productId, rating, content, createdAt) VALUES
('Alex M.', 1, 5, 'I have been using these headphones daily for work and travel, and the noise cancellation is genuinely impressive. They completely block out airplane engine noise and office chatter, allowing me to focus or relax. The sound quality is rich with deep bass and clear highs, and the battery easily lasts me an entire workweek. They are also surprisingly comfortable for long listening sessions.', NOW()),
('Jordan S.', 1, 4, 'The headphones sound fantastic and the noise canceling works very well, especially in busy environments. I use them during my commute and they make a huge difference. My only minor complaint is that the touch controls take some getting used to, but once you learn them they are convenient.', NOW()),
('Priya K.', 1, 5, 'As someone who works in a noisy household, these headphones have been a lifesaver. The build quality feels premium and the ear cups don’t cause fatigue even after several hours. Calls are clear and people can hear me without issues. Definitely worth the price.', NOW()),
('Michael T.', 1, 4, 'I bought these mainly for travel and they perform very well. The noise cancellation is excellent and the sound profile is balanced. I wish the carrying case was slightly smaller, but that is a small tradeoff for the overall performance.', NOW()),
('Sara L.', 1, 5, 'These are the best wireless headphones I have owned. The connection is stable, the battery life is outstanding, and the noise cancellation rivals much more expensive models. I use them daily for music, podcasts, and meetings.', NOW()),

('Chris D.', 2, 5, 'This fitness watch has exceeded my expectations. The heart rate and sleep tracking seem accurate, and the GPS is reliable for outdoor runs. I appreciate how detailed the fitness reports are in the app, which helps me understand my habits better.', NOW()),
('Emily R.', 2, 4, 'I really like the design and comfort of this watch. It tracks my workouts well and the battery lasts several days. The interface could be a little more responsive at times, but overall it does what I need it to do.', NOW()),
('Daniel H.', 2, 5, 'I have tried several fitness watches and this one strikes a great balance between features and price. The activity tracking motivates me to move more, and the sleep insights have been surprisingly helpful in improving my routine.', NOW()),
('Nina P.', 2, 4, 'The watch is lightweight and comfortable enough to wear all day. I use it mainly for walking and yoga, and the tracking has been consistent. I wish it had a few more customization options for watch faces.', NOW()),
('Robert W.', 2, 5, 'Excellent fitness companion. The water resistance makes it great for swimming, and the heart rate tracking seems very accurate. I also like how easy it is to sync data to my phone.', NOW()),

('Laura B.', 3, 5, 'This espresso machine has completely transformed my morning routine. The coffee tastes just as good as what I get from my local café, and the built-in grinder ensures everything is fresh. It is easy to use once set up, and the milk frother produces smooth, creamy foam.', NOW()),
('Kevin J.', 3, 4, 'The quality of espresso this machine produces is excellent. I love the convenience of having everything in one unit. Cleaning takes a bit of time, but the results are worth the effort.', NOW()),
('Monica F.', 3, 5, 'I was hesitant due to the price, but after using this machine for a month I have no regrets. The espresso is rich and consistent, and I enjoy experimenting with different beans. It feels solid and well-built.', NOW()),
('Anthony G.', 3, 4, 'Great machine for home baristas. The controls are intuitive and the grinder works well. It is a bit noisy when grinding, but that is expected. Overall, very happy with the purchase.', NOW()),
('Sophia C.', 3, 5, 'This espresso machine delivers café-quality drinks at home. I make lattes and cappuccinos daily, and the milk frother performs perfectly. It has paid for itself by reducing my coffee shop visits.', NOW()),

('Brian K.', 4, 5, 'I spend long hours at my desk and this chair has made a noticeable difference in my comfort and posture. The lumbar support is excellent and the adjustments allow me to customize it perfectly for my body.', NOW()),
('Olivia N.', 4, 4, 'The chair is sturdy and comfortable, especially for extended work sessions. Assembly was straightforward and the materials feel durable. I wish the armrests had a bit more padding.', NOW()),
('Steven A.', 4, 5, 'After switching to this ergonomic chair, my back pain has significantly reduced. The seat cushioning is supportive without being too firm, and the recline feature is great for short breaks.', NOW()),
('Hannah E.', 4, 4, 'Very comfortable chair with a professional look. It fits well in my home office and provides good support. The wheels roll smoothly and the adjustments are easy to use.', NOW()),
('Mark V.', 4, 5, 'This is one of the best office chairs I have owned. It encourages good posture and remains comfortable even after an entire workday. Well worth the investment.', NOW()),

('Jason L.', 5, 5, 'This camera delivers excellent 4K video quality and works perfectly for streaming and video calls. The image is sharp, colors are accurate, and it performs well even in lower light conditions.', NOW()),
('Rachel M.', 5, 4, 'I use this camera for online meetings and occasional content creation. The setup was simple and the video quality is a big upgrade from my old webcam. The built-in microphone is decent, though I prefer using an external one.', NOW()),
('Tom S.', 5, 5, 'Fantastic camera for streaming. The autofocus is fast and reliable, and the 4K resolution makes a noticeable difference. It feels well-built and professional.', NOW()),
('Linda P.', 5, 4, 'The video quality is excellent and the camera integrates well with my streaming software. It can get a little warm after long sessions, but performance has been stable.', NOW()),
('Eric D.', 5, 5, 'I bought this for content creation and it has been a great investment. The clarity and smoothness of the video are outstanding, and it has elevated the overall quality of my streams.', NOW());
