module.exports = (sequelize, DataTypes) => {
  const SentimentResult = sequelize.define('SentimentResult', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    postId: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'post_id'
    },
    sentiment: {
      type: DataTypes.ENUM('positive', 'negative', 'neutral'),
      allowNull: false
    },
    confidence: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    analyzedAt: {
      type: DataTypes.DATE,
      field: 'analyzed_at'
    }
  }, {
    tableName: 'sentiment_results',
    underscored: true,
    timestamps: true,
    updatedAt: false
  });

  return SentimentResult;
};