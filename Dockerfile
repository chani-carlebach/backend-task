FROM node:22
WORKDIR /app

ENV NODE_TLS_REJECT_UNAUTHORIZED=0
RUN npm config set strict-ssl false

COPY package*.json ./
RUN npm install

# העתקת הסכימה
COPY prisma ./prisma/

# יצירת הקליינט - בגרסה 6 זה פשוט עובד
RUN npx prisma generate

COPY . .
CMD npx prisma db push && node main.js