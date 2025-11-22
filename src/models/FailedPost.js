module.exports = (sequelize, DataTypes) => {
  const FailedPost = sequelize.define('FailedPost', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    postId: {
      type: DataTypes.STRING,
      field: 'post_id'
    },
    platform: {
      type: DataTypes.ENUM('instagram', 'tiktok'),
      allowNull: false
    },
    originalData: {
      type: DataTypes.TEXT, // Ganti dari JSONB ke TEXT
      field: 'original_data',
      get() {
        const rawValue = this.getDataValue('originalData');
        return rawValue ? JSON.parse(rawValue) : null;
      },
      set(value) {
        this.setDataValue('originalData', JSON.stringify(value));
      }
    },
    errorMessage: {
      type: DataTypes.TEXT,
      field: 'error_message'
    },
    retryCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: 'retry_count'
    },
    failedAt: {
      type: DataTypes.DATE,
      field: 'failed_at'
    }
  }, {
    tableName: 'failed_posts',
    underscored: true,
    timestamps: true,
    updatedAt: false
  });

  return FailedPost;
};