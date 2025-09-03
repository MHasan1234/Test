const Message = require("../models/messageModel");

exports.getText = async (req, res) => {
  try {
    const messageDoc = await Message.findOne();

    if (messageDoc) {
      res.status(200).json({ message: messageDoc.text });
    } else {
      res
        .status(404)
        .json({
          message: "No message found in the database. Please create one first.",
        });
    }
  } catch (error) {
    console.error("Error fetching message:", error);
    res
      .status(500)
      .json({ message: "An error occurred while fetching the message." });
  }
};

exports.createText = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "The 'text' field is required." });
    }

    const newMessage = new Message({ text });

    await newMessage.save();

    res
      .status(201)
      .json({ message: "Message created successfully!", data: newMessage });
  } catch (error) {
    console.error("Error creating message:", error);
    res
      .status(500)
      .json({ message: "An error occurred while creating the message." });
  }
};
