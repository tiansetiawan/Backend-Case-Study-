module.exports = (sequelize, DataTypes) => {
  const ProcessedPost = sequelize.define('ProcessedPost', {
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
    platform: {
      type: DataTypes.ENUM('instagram', 'tiktok'),
      allowNull: false
    },
    brand: {
      type: DataTypes.STRING,
      allowNull: false
    },
    keyword: {
      type: DataTypes.STRING,
      allowNull: false
    },
    matchedText: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'matched_text'
    },
    matchedField: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'matched_field'
    },
    originalData: {
      type: DataTypes.TEXT, // Ganti dari JSONB ke TEXT untuk MySQL
      allowNull: false,
      field: 'original_data',
      get() {
        const rawValue = this.getDataValue('originalData');
        return rawValue ? JSON.parse(rawValue) : null;
      },
      set(value) {
        this.setDataValue('originalData', JSON.stringify(value));
      }
    },
    createdAt: {
      type: DataTypes.DATE,
      field: 'created_at'
    }
  }, {
    tableName: 'processed_posts',
    underscored: true,
    timestamps: true,
    updatedAt: false
  });

  return ProcessedPost;
};