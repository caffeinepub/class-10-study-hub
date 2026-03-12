import Map "mo:core/Map";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Char "mo:core/Char";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import OutCall "http-outcalls/outcall";

actor {
  // Data Types
  type Note = {
    id : Nat;
    title : Text;
    content : Text;
    subject : Text;
    createdAt : Int;
    updatedAt : Int;
  };

  type ChatMessage = {
    id : Nat;
    question : Text;
    answer : Text;
    timestamp : Int;
  };

  var nextNoteId = 1;
  var nextChatId = 1;

  // Persistent Storage
  let notes = Map.empty<Nat, Note>();
  let chatHistory = Map.empty<Nat, ChatMessage>();

  module Note {
    public func compare(note1 : Note, note2 : Note) : Order.Order {
      Nat.compare(note1.id, note2.id);
    };
  };

  module ChatMessage {
    public func compareByTimestamp(msg1 : ChatMessage, msg2 : ChatMessage) : Order.Order {
      Int.compare(msg2.timestamp, msg1.timestamp);
    };
  };

  // Notes Manager
  public shared ({ caller }) func createNote(title : Text, content : Text, subject : Text) : async Note {
    let now = Time.now();
    let note = {
      id = nextNoteId;
      title;
      content;
      subject;
      createdAt = now;
      updatedAt = now;
    };
    notes.add(nextNoteId, note);
    nextNoteId += 1;
    note;
  };

  public query ({ caller }) func getNotes() : async [Note] {
    notes.values().toArray().sort();
  };

  public shared ({ caller }) func updateNote(id : Nat, title : Text, content : Text, subject : Text) : async ?Note {
    switch (notes.get(id)) {
      case (null) { null };
      case (?existing) {
        let updated = {
          id = existing.id;
          title;
          content;
          subject;
          createdAt = existing.createdAt;
          updatedAt = Time.now();
        };
        notes.add(id, updated);
        ?updated;
      };
    };
  };

  public shared ({ caller }) func deleteNote(id : Nat) : async Bool {
    if (notes.containsKey(id)) {
      notes.remove(id);
      true;
    } else {
      false;
    };
  };

  // AI Doubt Solver
  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  func urlEncodeSpaces(text : Text) : Text {
    let charArray = text.toArray().map(func(c) { if (c == ' ') { '%' } else { c } });
    Text.fromArray(charArray);
  };

  public shared ({ caller }) func askQuestion(question : Text) : async Text {
    let prompt = "You are a helpful Class 10 student tutor. Answer this question briefly and clearly: " # question;
    let url = "https://text.pollinations.ai/" # urlEncodeSpaces(prompt);
    let response = await OutCall.httpGetRequest(url, [], transform);

    let chatMsg = {
      id = nextChatId;
      question;
      answer = response;
      timestamp = Time.now();
    };
    chatHistory.add(nextChatId, chatMsg);
    nextChatId += 1;

    response;
  };

  // Chat History Management
  public query ({ caller }) func getChatHistory() : async [ChatMessage] {
    chatHistory.values().toArray().sort(ChatMessage.compareByTimestamp);
  };

  public shared ({ caller }) func clearChatHistory() : async Bool {
    chatHistory.clear();
    true;
  };
};
